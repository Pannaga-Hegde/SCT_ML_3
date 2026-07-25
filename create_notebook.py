import nbformat as nbf

def create_notebook():
    nb = nbf.v4.new_notebook()
    
    # Define cells list
    cells = []
    
    # ----------------------------------------------------
    # Title & Introduction
    # ----------------------------------------------------
    cells.append(nbf.v4.new_markdown_cell(
        "# Cats vs. Dogs Image Classification using Support Vector Machine (SVM) and HOG Features\n"
        "This notebook implements a complete Machine Learning pipeline using Support Vector Machine (SVM) "
        "and Histogram of Oriented Gradients (HOG) features to classify images of Cats and Dogs from the Kaggle Dogs vs Cats dataset. "
        "The notebook covers data loading, HOG feature extraction, feature scaling, model training (Linear vs RBF kernels), "
        "evaluation, and visualizations.\n\n"
        "**Author:** SkillCraft Technology ML Intern\n"
        "**Task:** Task 3"
    ))
    
    # ----------------------------------------------------
    # 1. Import Libraries
    # ----------------------------------------------------
    cells.append(nbf.v4.new_markdown_cell(
        "## 1. Import Libraries\n"
        "We begin by importing the necessary python libraries:\n"
        "- `NumPy` for numerical operations.\n"
        "- `Pandas` for data representation and CSV generation.\n"
        "- `OpenCV` (cv2) for image loading and preprocessing.\n"
        "- `skimage.feature.hog` from `scikit-image` for Histogram of Oriented Gradients feature extraction.\n"
        "- `Matplotlib` and `Seaborn` for rich data visualization.\n"
        "- `Joblib` for model serialization.\n"
        "- `Scikit-learn` for splitting data, scaling features, training the SVM models, and evaluating performance."
    ))
    
    cells.append(nbf.v4.new_code_cell(
        "import os\n"
        "import cv2\n"
        "import joblib\n"
        "import numpy as np\n"
        "import pandas as pd\n"
        "import matplotlib.pyplot as plt\n"
        "import seaborn as sns\n"
        "from skimage.feature import hog\n"
        "from sklearn.model_selection import train_test_split\n"
        "from sklearn.preprocessing import StandardScaler, LabelEncoder\n"
        "from sklearn.svm import SVC\n"
        "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, classification_report, confusion_matrix\n"
        "\n"
        "# Ensure the output images directory exists\n"
        "os.makedirs('images', exist_ok=True)\n"
        "print('All libraries imported successfully!')"
    ))
    
    # ----------------------------------------------------
    # 2. Load Dataset
    # ----------------------------------------------------
    cells.append(nbf.v4.new_markdown_cell(
        "## 2. Load Dataset\n"
        "We read the images from `dataset/train/`, automatically extract the labels from filenames (`cat.X.jpg` -> `0`, `dog.X.jpg` -> `1`), "
        "and record their metadata."
    ))
    
    cells.append(nbf.v4.new_code_cell(
        "train_dir = 'dataset/train'\n"
        "image_files = [f for f in os.listdir(train_dir) if f.lower().endswith(('.jpg', '.jpeg', '.png'))]\n"
        "\n"
        "data_records = []\n"
        "for file in image_files:\n"
        "    parts = file.split('.')\n"
        "    if len(parts) >= 3:\n"
        "        label_name = parts[0].capitalize()\n"
        "        label = 0 if label_name.lower() == 'cat' else 1\n"
        "        path = os.path.join(train_dir, file)\n"
        "        data_records.append({\n"
        "            'filename': file,\n"
        "            'filepath': path,\n"
        "            'label_name': label_name,\n"
        "            'label': label\n"
        "        })\n"
        "\n"
        "df = pd.DataFrame(data_records)\n"
        "num_images = len(df)\n"
        "num_cats = len(df[df['label'] == 0])\n"
        "num_dogs = len(df[df['label'] == 1])\n"
        "\n"
        "print(f'Total number of images: {num_images}')\n"
        "print(f'Number of Cats: {num_cats}')\n"
        "print(f'Number of Dogs: {num_dogs}')"
    ))
    
    # ----------------------------------------------------
    # 3. Dataset Overview
    # ----------------------------------------------------
    cells.append(nbf.v4.new_markdown_cell(
        "## 3. Dataset Overview\n"
        "Let's display the dataframe structure, basic statistics, the class distribution, image dimensions, and some sample images."
    ))
    
    cells.append(nbf.v4.new_code_cell(
        "# Display df.info()\n"
        "print('--- Dataframe Info ---')\n"
        "df.info()\n"
        "\n"
        "print('\\n--- Dataframe Head ---')\n"
        "print(df.head())\n"
        "\n"
        "print('\\n--- Dataset Statistics ---')\n"
        "print(df.describe(include='all'))"
    ))
    
    cells.append(nbf.v4.new_code_cell(
        "# Get image dimensions for samples\n"
        "dims = []\n"
        "for path in df['filepath'].head(50):\n"
        "    img = cv2.imread(path)\n"
        "    if img is not None:\n"
        "        dims.append(img.shape)\n"
        "dim_df = pd.DataFrame(dims, columns=['Height', 'Width', 'Channels'])\n"
        "print('Sample image dimensions statistics:')\n"
        "print(dim_df.describe())"
    ))
    
    cells.append(nbf.v4.new_code_cell(
        "# Visualizing Class Distribution\n"
        "plt.figure(figsize=(6, 4))\n"
        "sns.countplot(x='label_name', data=df, palette='Set2')\n"
        "plt.title('Class Distribution (Cats vs Dogs)')\n"
        "plt.xlabel('Class')\n"
        "plt.ylabel('Count')\n"
        "plt.grid(axis='y', linestyle='--', alpha=0.7)\n"
        "plt.savefig('images/class_distribution.png', bbox_inches='tight', dpi=150)\n"
        "plt.show()"
    ))
    
    cells.append(nbf.v4.new_code_cell(
        "# Displaying Sample Images\n"
        "fig, axes = plt.subplots(2, 4, figsize=(12, 6))\n"
        "fig.suptitle('Sample Images from the Dataset', fontsize=16)\n"
        "sample_cats = df[df['label'] == 0].sample(4, random_state=42)\n"
        "sample_dogs = df[df['label'] == 1].sample(4, random_state=42)\n"
        "samples = pd.concat([sample_cats, sample_dogs])\n"
        "\n"
        "for ax, (_, row) in zip(axes.flat, samples.iterrows()):\n"
        "    img = cv2.imread(row['filepath'])\n"
        "    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)\n"
        "    ax.imshow(img_rgb)\n"
        "    ax.set_title(f\"{row['label_name']} (Dim: {img.shape[1]}x{img.shape[0]})\")\n"
        "    ax.axis('off')\n"
        "\n"
        "plt.tight_layout()\n"
        "plt.savefig('images/sample_images.png', bbox_inches='tight', dpi=150)\n"
        "plt.show()"
    ))
    
    # ----------------------------------------------------
    # 4. Image Preprocessing & HOG Feature Extraction
    # ----------------------------------------------------
    cells.append(nbf.v4.new_markdown_cell(
        "## 4. Image Preprocessing & HOG Feature Extraction\n"
        "To improve the robustness and accuracy of our classifier, we extract **Histogram of Oriented Gradients (HOG)** features "
        "instead of flattening raw pixel values. HOG features are powerful descriptor representations that capture shape, texture, and edge "
        "structures while offering invariance to lighting conditions and small spatial translations.\n\n"
        "Our updated pipeline includes:\n"
        "1. **Convert to Grayscale**: Focuses on structural details and reduces dimensions.\n"
        "2. **Resize**: Resizes images to $128 \\times 128$ pixels to provide sufficient detail for cell/block gradient analysis.\n"
        "3. **Extract HOG Features**: Computes local gradient orientations across cells ($8 \\times 8$ pixels) and normalizes over blocks ($2 \\times 2$ cells).\n"
        "This yields a rich feature vector of length 8,100 per image, which is passed directly to the classifier."
    ))
    
    cells.append(nbf.v4.new_code_cell(
        "X = []\n"
        "y = []\n"
        "\n"
        "print('Extracting HOG features (this might take a few moments)...')\n"
        "for idx, row in df.iterrows():\n"
        "    img = cv2.imread(row['filepath'])\n"
        "    if img is not None:\n"
        "        # Convert to grayscale\n"
        "        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)\n"
        "        # Resize to 128x128\n"
        "        resized = cv2.resize(gray, (128, 128))\n"
        "        # Extract HOG features\n"
        "        features = hog(\n"
        "            resized,\n"
        "            orientations=9,\n"
        "            pixels_per_cell=(8, 8),\n"
        "            cells_per_block=(2, 2),\n"
        "            block_norm='L2-Hys',\n"
        "            visualize=False\n"
        "        )\n"
        "        X.append(features)\n"
        "        y.append(row['label'])\n"
        "\n"
        "X = np.array(X)\n"
        "y = np.array(y)\n"
        "print(f'HOG Features shape: {X.shape}')\n"
        "print(f'Labels shape: {y.shape}')"
    ))
    
    # ----------------------------------------------------
    # 5. Train-Test Split
    # ----------------------------------------------------
    cells.append(nbf.v4.new_markdown_cell(
        "## 5. Train-Test Split\n"
        "We split the dataset into an 80% training set (to train the SVM model) and a 20% test set (to evaluate model generalization). "
        "We set `random_state=42` to ensure reproducible results."
    ))
    
    cells.append(nbf.v4.new_code_cell(
        "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.20, random_state=42, stratify=y)\n"
        "print(f'Training features shape: {X_train.shape}')\n"
        "print(f'Testing features shape: {X_test.shape}')"
    ))
    
    # ----------------------------------------------------
    # 6. Feature Scaling
    # ----------------------------------------------------
    cells.append(nbf.v4.new_markdown_cell(
        "## 6. Feature Scaling\n"
        "### Why Feature Scaling is Important for Support Vector Machines (SVM)\n"
        "SVM algorithms find an optimal hyperplane that maximizes the margin between classes. "
        "The optimization objective is based on computing distances (dot products and Euclidean distances) between data points (support vectors). "
        "If some features have much larger scales than others, the distance calculations will be dominated by those features. "
        "Scaling ensuring all features contribute equally, leading to faster convergence and better classification boundaries. "
        "Here we fit the `StandardScaler` on the training set and transform both training and testing sets."
    ))
    
    cells.append(nbf.v4.new_code_cell(
        "scaler = StandardScaler()\n"
        "X_train_scaled = scaler.fit_transform(X_train)\n"
        "X_test_scaled = scaler.transform(X_test)\n"
        "print('Feature scaling completed successfully!')"
    ))
    
    # ----------------------------------------------------
    # 7. Train Support Vector Machine
    # ----------------------------------------------------
    cells.append(nbf.v4.new_markdown_cell(
        "## 7. Train Support Vector Machine\n"
        "We will train and compare two SVM kernels:\n"
        "1. **Linear Kernel**: Finds a linear boundary in the HOG feature space.\n"
        "2. **RBF (Radial Basis Function) Kernel**: Projects features into an infinite-dimensional space to handle non-linear boundaries.\n\n"
        "We train both and compare their accuracy on the validation set, then select the better-performing model."
    ))
    
    cells.append(nbf.v4.new_code_cell(
        "print('Training SVM with Linear Kernel...')\n"
        "svm_linear = SVC(kernel='linear', C=0.01, random_state=42)\n"
        "svm_linear.fit(X_train_scaled, y_train)\n"
        "y_pred_linear = svm_linear.predict(X_test_scaled)\n"
        "acc_linear = accuracy_score(y_test, y_pred_linear)\n"
        "print(f'Linear Kernel Accuracy: {acc_linear:.4f}')\n"
        "\n"
        "print('\\nTraining SVM with RBF Kernel...')\n"
        "svm_rbf = SVC(kernel='rbf', C=1.0, gamma='scale', random_state=42)\n"
        "svm_rbf.fit(X_train_scaled, y_train)\n"
        "y_pred_rbf = svm_rbf.predict(X_test_scaled)\n"
        "acc_rbf = accuracy_score(y_test, y_pred_rbf)\n"
        "print(f'RBF Kernel Accuracy: {acc_rbf:.4f}')"
    ))
    
    cells.append(nbf.v4.new_code_cell(
        "# Select the better-performing model\n"
        "if acc_rbf >= acc_linear:\n"
        "    best_model = svm_rbf\n"
        "    best_kernel = 'RBF'\n"
        "    best_preds = y_pred_rbf\n"
        "else:\n"
        "    best_model = svm_linear\n"
        "    best_kernel = 'Linear'\n"
        "    best_preds = y_pred_linear\n"
        "\n"
        "print(f'Selected Model: {best_kernel} Kernel SVM (Accuracy: {max(acc_linear, acc_rbf):.4f})')"
    ))
    
    # ----------------------------------------------------
    # 8. Model Evaluation
    # ----------------------------------------------------
    cells.append(nbf.v4.new_markdown_cell(
        "## 8. Model Evaluation\n"
        "We evaluate the selected best model using various standard classification metrics:\n"
        "- **Accuracy**: Overall fraction of correct predictions.\n"
        "- **Precision**: Proportion of positive predictions that are correct.\n"
        "- **Recall**: Proportion of actual positives correctly identified.\n"
        "- **F1 Score**: Harmonic mean of precision and recall.\n"
        "- **Classification Report**: Full breakdown of class-level metrics.\n"
        "- **Confusion Matrix**: Visual matrix showing true negatives, false positives, false negatives, and true positives."
    ))
    
    cells.append(nbf.v4.new_code_cell(
        "acc = accuracy_score(y_test, best_preds)\n"
        "prec = precision_score(y_test, best_preds)\n"
        "rec = recall_score(y_test, best_preds)\n"
        "f1 = f1_score(y_test, best_preds)\n"
        "\n"
        "print(f'Accuracy:  {acc:.4f}')\n"
        "print(f'Precision: {prec:.4f}')\n"
        "print(f'Recall:    {rec:.4f}')\n"
        "print(f'F1 Score:  {f1:.4f}')\n"
        "\n"
        "print('\\nClassification Report:')\n"
        "print(classification_report(y_test, best_preds, target_names=['Cat', 'Dog']))"
    ))
    
    # ----------------------------------------------------
    # 9. Visualizations
    # ----------------------------------------------------
    cells.append(nbf.v4.new_markdown_cell(
        "## 9. Visualizations\n"
        "We plot the confusion matrix, along with random samples of correct and incorrect predictions from the test set."
    ))
    
    cells.append(nbf.v4.new_code_cell(
        "cm = confusion_matrix(y_test, best_preds)\n"
        "plt.figure(figsize=(6, 5))\n"
        "sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', xticklabels=['Cat', 'Dog'], yticklabels=['Cat', 'Dog'])\n"
        "plt.title(f'Confusion Matrix - {best_kernel} Kernel SVM')\n"
        "plt.xlabel('Predicted Label')\n"
        "plt.ylabel('True Label')\n"
        "plt.savefig('images/confusion_matrix.png', bbox_inches='tight', dpi=150)\n"
        "plt.show()"
    ))
    
    cells.append(nbf.v4.new_code_cell(
        "# Identify Correct and Incorrect indices\n"
        "correct_indices = np.where(best_preds == y_test)[0]\n"
        "incorrect_indices = np.where(best_preds != y_test)[0]\n"
        "\n"
        "# Plot correct predictions\n"
        "fig, axes = plt.subplots(1, 4, figsize=(12, 4))\n"
        "fig.suptitle('Sample Correct Predictions (Grayscale Input)', fontsize=16)\n"
        "selected_correct = np.random.choice(correct_indices, min(4, len(correct_indices)), replace=False)\n"
        "for i, idx in enumerate(selected_correct):\n"
        "    # Since we can't reconstruct HOG vector easily, we reload the original image from df to show the picture!\n"
        "    # Let's map X_test back to original indices. We can use the test set indices from train_test_split:\n"
        "    # Wait, we split with train_test_split on index array to get files:\n"
        "    pass\n"
        "\n"
        "# A simpler way to show images: we reload the file associated with the test set\n"
        "indices_train, indices_test = train_test_split(df.index, test_size=0.20, random_state=42, stratify=df['label'])\n"
        "\n"
        "for i, idx in enumerate(selected_correct):\n"
        "    original_df_idx = indices_test[idx]\n"
        "    img = cv2.imread(df.loc[original_df_idx, 'filepath'])\n"
        "    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)\n"
        "    axes[i].imshow(img_rgb)\n"
        "    actual = df.loc[original_df_idx, 'label_name']\n"
        "    pred = 'Cat' if best_preds[idx] == 0 else 'Dog'\n"
        "    axes[i].set_title(f'True: {actual}\\nPred: {pred}')\n"
        "    axes[i].axis('off')\n"
        "plt.tight_layout()\n"
        "plt.savefig('images/correct_predictions.png', bbox_inches='tight', dpi=150)\n"
        "plt.show()\n"
        "\n"
        "# Plot incorrect predictions\n"
        "if len(incorrect_indices) > 0:\n"
        "    fig, axes = plt.subplots(1, min(4, len(incorrect_indices)), figsize=(12, 4))\n"
        "    fig.suptitle('Sample Incorrect Predictions', fontsize=16)\n"
        "    selected_incorrect = np.random.choice(incorrect_indices, min(4, len(incorrect_indices)), replace=False)\n"
        "    if len(incorrect_indices) == 1:\n"
        "        axes = [axes]\n"
        "    for i, idx in enumerate(selected_incorrect):\n"
        "        original_df_idx = indices_test[idx]\n"
        "        img = cv2.imread(df.loc[original_df_idx, 'filepath'])\n"
        "        img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)\n"
        "        axes[i].imshow(img_rgb)\n"
        "        actual = df.loc[original_df_idx, 'label_name']\n"
        "        pred = 'Cat' if best_preds[idx] == 0 else 'Dog'\n"
        "        axes[i].set_title(f'True: {actual}\\nPred: {pred}')\n"
        "        axes[i].axis('off')\n"
        "    plt.tight_layout()\n"
        "    plt.savefig('images/incorrect_predictions.png', bbox_inches='tight', dpi=150)\n"
        "    plt.show()\n"
        "else:\n"
        "    print('No incorrect predictions found!')"
    ))
    
    # ----------------------------------------------------
    # 10. Predictions on Unseen Test Images
    # ----------------------------------------------------
    cells.append(nbf.v4.new_markdown_cell(
        "## 10. Predictions\n"
        "We load unseen test images from `dataset/test/` to make new predictions and evaluate them."
    ))
    
    cells.append(nbf.v4.new_code_cell(
        "test_dir = 'dataset/test'\n"
        "test_files = [f for f in os.listdir(test_dir) if f.lower().endswith(('.jpg', '.jpeg', '.png'))]\n"
        "\n"
        "prediction_results = []\n"
        "for file in test_files:\n"
        "    path = os.path.join(test_dir, file)\n"
        "    img = cv2.imread(path)\n"
        "    if img is not None:\n"
        "        # Preprocess exactly same way (Grayscale -> Resize 128x128 -> HOG)\n"
        "        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)\n"
        "        resized = cv2.resize(gray, (128, 128))\n"
        "        features = hog(\n"
        "            resized,\n"
        "            orientations=9,\n"
        "            pixels_per_cell=(8, 8),\n"
        "            cells_per_block=(2, 2),\n"
        "            block_norm='L2-Hys',\n"
        "            visualize=False\n"
        "        )\n"
        "        # Scale features using the fitted scaler\n"
        "        scaled = scaler.transform([features])\n"
        "        pred = best_model.predict(scaled)[0]\n"
        "        \n"
        "        actual_label_name = 'Cat' if 'cat' in file.lower() else 'Dog'\n"
        "        predicted_label_name = 'Cat' if pred == 0 else 'Dog'\n"
        "        result = 'Correct' if actual_label_name == predicted_label_name else 'Incorrect'\n"
        "        \n"
        "        prediction_results.append({\n"
        "            'Filename': file,\n"
        "            'Actual Label': actual_label_name,\n"
        "            'Predicted Label': predicted_label_name,\n"
        "            'Result': result\n"
        "        })\n"
        "\n"
        "pred_df = pd.DataFrame(prediction_results)\n"
        "print('Predictions on Unseen Test Images:')\n"
        "print(pred_df)"
    ))
    
    # ----------------------------------------------------
    # 11. Save Outputs
    # ----------------------------------------------------
    cells.append(nbf.v4.new_markdown_cell(
        "## 11. Save Outputs\n"
        "Finally, we save the trained SVM model, the fitted Standard Scaler, a label encoder (using Scikit-learn's `LabelEncoder` for completeness), "
        "and export the predictions dataframe to a CSV file."
    ))
    
    cells.append(nbf.v4.new_code_cell(
        "# Save models\n"
        "joblib.dump(best_model, 'svm_model.pkl')\n"
        "joblib.dump(scaler, 'scaler.pkl')\n"
        "\n"
        "# Save Label Encoder for completeness\n"
        "le = LabelEncoder()\n"
        "le.fit(['Cat', 'Dog'])\n"
        "joblib.dump(le, 'label_encoder.pkl')\n"
        "\n"
        "# Save predictions to CSV\n"
        "pred_df.to_csv('predictions.csv', index=False)\n"
        "\n"
        "print('Saved svm_model.pkl, scaler.pkl, label_encoder.pkl, and predictions.csv successfully!')"
    ))
    
    # Set cells to notebook
    nb['cells'] = cells
    
    # Write to file
    with open('cats_dogs_svm.ipynb', 'w', encoding='utf-8') as f:
        nbf.write(nb, f)
    print("Notebook cats_dogs_svm.ipynb created successfully!")

if __name__ == "__main__":
    create_notebook()
