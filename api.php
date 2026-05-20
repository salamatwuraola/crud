<?php
include 'db.php';

$action = $_GET['action'] ?? '';

if ($action == "create") {
    $task = $_POST['task'];

    $stmt = $conn->prepare("INSERT INTO tasks (task_name) VALUES (?)");
    $stmt->bind_param("s", $task);
    $stmt->execute();

    echo "success";
}

if ($action == "read") {
    $result = $conn->query("SELECT * FROM tasks ORDER BY id ASC");

    $tasks = [];

    while ($row = $result->fetch_assoc()) {
        $tasks[] = $row;
    }

    echo json_encode($tasks);
}

if ($action == "update") {
    $id = $_POST['id'];
    $status = $_POST['status'];

    if ($status == 1) {
        $stmt = $conn->prepare("UPDATE tasks SET status=?, completed_at=NOW() WHERE id=?");
    } else {
        $stmt = $conn->prepare("UPDATE tasks SET status=?, completed_at=NULL WHERE id=?");
    }

    $stmt->bind_param("ii", $status, $id);
    $stmt->execute();

    echo "updated";
}

if ($action == "edit") {
    $id = $_POST['id'];
    $task_name = $_POST['task_name'];

    $stmt = $conn->prepare("UPDATE tasks SET task_name=? WHERE id=?");
    $stmt->bind_param("si", $task_name, $id);
    $stmt->execute();

    echo "updated";
}

if ($action == "delete") {
    $id = $_POST['id'];

    $stmt = $conn->prepare("DELETE FROM tasks WHERE id=?");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    echo "deleted";
}
?>