import os
import sys
import py_compile

def verify_codebase():
    print("HeritageLens Cultural Platform - Python Syntax & Backend Verification")
    print("====================================================================")
    
    app_dir = os.path.join(os.path.dirname(__file__), "app")
    if not os.path.exists(app_dir):
        print(f"Error: app directory not found at {app_dir}")
        sys.exit(1)
        
    error_count = 0
    success_count = 0
    
    for root, dirs, files in os.walk(app_dir):
        for file in files:
            if file.endswith(".py"):
                file_path = os.path.join(root, file)
                try:
                    py_compile.compile(file_path, doraise=True)
                    print(f"  [OK]  {os.path.relpath(file_path, app_dir)}")
                    success_count += 1
                except py_compile.PyCompileError as e:
                    print(f"  [ERR] {os.path.relpath(file_path, app_dir)}")
                    print(f"        {str(e)}")
                    error_count += 1
                    
    print("====================================================================")
    print(f"Compilation Results: {success_count} files verified successfully, {error_count} syntax errors.")
    
    if error_count > 0:
        sys.exit(1)
    else:
        print("Verification PASSED. Codebase has no syntax errors.")
        sys.exit(0)

if __name__ == "__main__":
    verify_codebase()
