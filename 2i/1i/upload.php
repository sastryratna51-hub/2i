<?php
// Enable CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Set upload directory
$targetDir = "uploads/";
if (!file_exists($targetDir)) {
    mkdir($targetDir, 0777, true);
}

$response = array();

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['file'])) {
    $file = $_FILES['file'];
    $section = isset($_POST['section']) ? preg_replace('/[^a-zA-Z0-9_]/', '', $_POST['section']) : 'uploads';
    // Only allow banners, gallery, staff, uploads
    $allowedSections = array('banners', 'gallery', 'staff', 'uploads');
    if (!in_array($section, $allowedSections)) {
        $section = 'uploads';
    }
    $targetDir = __DIR__ . '/' . $section . '/';
    if (!file_exists($targetDir)) {
        mkdir($targetDir, 0777, true);
    }
    // Generate unique filename
    $fileType = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    $uniqueName = time() . '_' . bin2hex(random_bytes(4)) . '.' . $fileType;
    $targetFile = $targetDir . $uniqueName;

    // Allow certain file types (add more as needed)
    $allowedTypes = array('jpg', 'jpeg', 'png', 'gif', 'pdf', 'doc', 'docx');
    if (!in_array($fileType, $allowedTypes)) {
        $response['error'] = 'Invalid file type.';
    } elseif (move_uploaded_file($file['tmp_name'], $targetFile)) {
        $response['success'] = true;
        // Return relative path for browser access
        $response['fileUrl'] = $section . '/' . $uniqueName;
    } else {
        $response['error'] = 'File upload failed.';
    }
} else {
    $response['error'] = 'No file uploaded.';
}

header('Content-Type: application/json');
echo json_encode($response);
?>