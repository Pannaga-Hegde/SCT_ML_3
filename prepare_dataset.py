import os
import shutil
import cv2

def prepare_data():
    source_cat_dir = "kagglecatsanddogs_5340/PetImages/Cat"
    source_dog_dir = "kagglecatsanddogs_5340/PetImages/Dog"
    
    train_dest = "dataset/train"
    test_dest = "dataset/test"
    
    # Create directories
    os.makedirs(train_dest, exist_ok=True)
    os.makedirs(test_dest, exist_ok=True)
    
    # Clean directories if they already exist
    for f in os.listdir(train_dest):
        os.remove(os.path.join(train_dest, f))
    for f in os.listdir(test_dest):
        os.remove(os.path.join(test_dest, f))
        
    print("Preparing train and test sets...")
    
    # Process Cats
    cat_files = sorted(os.listdir(source_cat_dir))
    valid_cats = []
    for file in cat_files:
        if file.lower().endswith(('.jpg', '.jpeg', '.png')):
            path = os.path.join(source_cat_dir, file)
            # Verify if image is valid and can be read by OpenCV
            try:
                img = cv2.imread(path)
                if img is not None and img.size > 0:
                    valid_cats.append(path)
            except Exception:
                pass
            if len(valid_cats) >= 1010: # We need 1000 train + 10 test
                break
                
    # Process Dogs
    dog_files = sorted(os.listdir(source_dog_dir))
    valid_dogs = []
    for file in dog_files:
        if file.lower().endswith(('.jpg', '.jpeg', '.png')):
            path = os.path.join(source_dog_dir, file)
            try:
                img = cv2.imread(path)
                if img is not None and img.size > 0:
                    valid_dogs.append(path)
            except Exception:
                pass
            if len(valid_dogs) >= 1010: # We need 1000 train + 10 test
                break
                
    print(f"Found {len(valid_cats)} valid Cat images and {len(valid_dogs)} valid Dog images.")
    
    # Copy to train/
    for i in range(1000):
        # Cat
        shutil.copy(valid_cats[i], os.path.join(train_dest, f"cat.{i}.jpg"))
        # Dog
        shutil.copy(valid_dogs[i], os.path.join(train_dest, f"dog.{i}.jpg"))
        
    # Copy to test/
    for i in range(1000, 1010):
        idx = i - 1000
        # Cat
        shutil.copy(valid_cats[i], os.path.join(test_dest, f"cat_test_{idx}.jpg"))
        # Dog
        shutil.copy(valid_dogs[i], os.path.join(test_dest, f"dog_test_{idx}.jpg"))
        
    print(f"Done! 1000 cats and 1000 dogs copied to {train_dest}")
    print(f"10 cats and 10 dogs copied to {test_dest}")

if __name__ == "__main__":
    prepare_data()
