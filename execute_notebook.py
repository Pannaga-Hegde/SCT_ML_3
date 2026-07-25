import nbformat
from nbclient import NotebookClient
import sys

def execute_nb():
    print("Loading notebook...")
    with open('cats_dogs_svm.ipynb', 'r', encoding='utf-8') as f:
        nb = nbformat.read(f, as_version=4)
        
    print("Executing notebook (this might take a minute as SVM models are trained)...")
    client = NotebookClient(nb, timeout=600, kernel_name='python3')
    try:
        client.execute()
        print("Notebook executed successfully!")
    except Exception as e:
        print(f"Error during notebook execution: {e}")
        sys.exit(1)
        
    print("Saving executed notebook...")
    with open('cats_dogs_svm.ipynb', 'w', encoding='utf-8') as f:
        nbformat.write(nb, f)
    print("Notebook saved successfully!")

if __name__ == "__main__":
    execute_nb()
