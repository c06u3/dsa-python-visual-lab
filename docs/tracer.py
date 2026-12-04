import sys, json, io, contextlib, types, math, ast, builtins, itertools
from collections import deque

ALLOWED_MODULES = {'json', 'math', 'collections', 'itertools', 'functools', 'heapq', 'bisect', 're', 'string', 'statistics', 'random', 'typing', 'dataclasses', 'copy', 'operator', 'decimal', 'fractions', 'array', 'enum', '__future__'}
BLOCKED_NAMES = {'eval', 'exec', 'compile', 'open', 'input', 'breakpoint', '__import__', 'globals', 'locals', 'vars', 'getattr', 'setattr', 'delattr'}

def validate_source(source):
    if not isinstance(source, str) or len(source) > 20000:
        return None, '程式碼不可超過 20,000 個字元。'
    try:
        tree = ast.parse(source, filename='<learner>')
    except SyntaxError as exc:
        return None, f'第 {exc.lineno} 行語法錯誤：{exc.msg}'
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            names = [alias.name for alias in node.names]
        elif isinstance(node, ast.ImportFrom):
            names = [node.module or '']
        else:
            names = []
        for name in names:
            if name.split('.')[0] not in ALLOWED_MODULES:
                return None, f'第 {node.lineno} 行：此實驗室不開放匯入 {name}。'
        if isinstance(node, ast.Name) and node.id in BLOCKED_NAMES:
            return None, f'第 {node.lineno} 行：此實驗室不開放使用 {node.id}。'
        if isinstance(node, ast.Attribute) and node.attr.startswith('__') and node.attr not in {'__init__'}:
            return None, f'第 {node.lineno} 行：此實驗室不開放存取 {node.attr}。'
    return tree, None

def restricted_import(name, globals=None, locals=None, fromlist=(), level=0):
    if level or name.split('.')[0] not in ALLOWED_MODULES:
        raise ImportError(f'此實驗室不開放匯入 {name}')
    return builtins.__import__(name, globals, locals, fromlist, level)

class LimitedOutput:
    def __init__(self): self.value = ''
    def write(self, text):
        self.value = (self.value + str(text))[-5000:]
        return len(text)
    def flush(self): pass
    def getvalue(self): return self.value

def trace_program(source, data):
    events = []
    output = LimitedOutput()
    objects = {}
    trace_bytes = 0
    tree, validation_error = validate_source(source)
    if validation_error:
        return json.dumps({'events': [], 'error': validation_error, 'stdout': '', 'embedded_inputs': {}}, ensure_ascii=False)
    def encode(value, depth=0):
        if value is None or isinstance(value, (bool, int, str)):
            return value if not isinstance(value,str) else value[:500]
        if isinstance(value,float):
            return value if math.isfinite(value) else str(value)
        if depth > 5: return '…'
        if isinstance(value,(list,tuple,deque,set)):
            return [encode(x,depth+1) for x in itertools.islice(value,60)]
        if isinstance(value,dict):
            return {str(k)[:80]:encode(v,depth+1) for k,v in itertools.islice(value.items(),60)}
        if hasattr(value,'__dict__') and not isinstance(value,(types.ModuleType,type,types.FunctionType)):
            ref = 'obj_' + str(id(value))
            if ref not in objects:
                objects[ref] = {'type':type(value).__name__, 'fields':{}}
                objects[ref]['fields'] = {k:encode(v,depth+1) for k,v in itertools.islice(((k,v) for k,v in vars(value).items() if not k.startswith('__')),40)}
            return {'$ref':ref}
        return '<'+type(value).__name__+'>'
    def variables(frame):
        return {k:encode(v) for k,v in itertools.islice(((k,v) for k,v in frame.f_locals.copy().items() if not k.startswith('__') and k!='DATA' and not isinstance(v,(types.ModuleType,type,types.FunctionType))),40)}
    def tracer(frame,event,arg):
        nonlocal trace_bytes
        if frame.f_code.co_filename != '<learner>': return tracer
        if event not in ('line','return','exception','call'): return tracer
        if len(events)>=1200: raise RuntimeError('追蹤超過 1200 步，請縮小測資')
        objects.clear()
        stack=[]
        current=frame
        while current and len(stack)<30:
            if current.f_code.co_filename=='<learner>':
                stack.append({'name':current.f_code.co_name,'line':current.f_lineno,'vars':variables(current)})
            current=current.f_back
        entry={'line':frame.f_lineno,'event':event,'vars':variables(frame),'stack':stack,'objects':dict(objects),'stdout':output.getvalue()[-5000:]}
        if event=='return': entry['result']=encode(arg)
        trace_bytes += len(json.dumps(entry, ensure_ascii=False))
        if trace_bytes > 8000000: raise RuntimeError('追蹤資料超過 8 MB，請縮小測資')
        events.append(entry)
        return tracer
    # Read literal top-level values without evaluating the learner's expressions.
    embedded_inputs = {}
    try:
        def collect_assignments(statements):
            for statement in statements:
                # Standard LeetCode test drivers place input literals under __main__.
                if isinstance(statement, ast.If):
                    collect_assignments(statement.body)
                    collect_assignments(statement.orelse)
                    continue
                if not isinstance(statement, (ast.Assign, ast.AnnAssign)):
                    continue
                target = statement.targets[0] if isinstance(statement, ast.Assign) and len(statement.targets) == 1 else statement.target if isinstance(statement, ast.AnnAssign) else None
                if not isinstance(target, ast.Name) or target.id.startswith('_') or target.id.lower() in {'output','result','answer','expected','actual'}:
                    continue
                try:
                    value = ast.literal_eval(statement.value)
                except (ValueError, TypeError, SyntaxError, MemoryError, RecursionError):
                    continue
                if value is None:
                    continue
                if len(embedded_inputs) < 12:
                    embedded_inputs[target.id] = encode(value)
        collect_assignments(tree.body)
    except (SyntaxError, ValueError):
        pass
    error=None
    safe_builtins = builtins.__dict__.copy()
    for name in BLOCKED_NAMES:
        safe_builtins.pop(name, None)
    safe_builtins['__import__'] = restricted_import
    namespace={'DATA':data,'__name__':'__main__','__builtins__':safe_builtins}
    try:
        with contextlib.redirect_stdout(output),contextlib.redirect_stderr(output):
            sys.settrace(tracer)
            exec(compile(source,'<learner>','exec'),namespace,namespace)
    except BaseException as exc:
        error=type(exc).__name__+': '+str(exc)[:500]
    finally:
        sys.settrace(None)
    return json.dumps({'events':events,'error':error,'stdout':output.getvalue()[-5000:],'embedded_inputs':embedded_inputs},ensure_ascii=False)
