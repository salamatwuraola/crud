<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Task Manager | Mustapha Salamat Wuraola</title>
<link rel="stylesheet" href="style.css">
</head>
<body>

<div class="container">
    <h1>Task Manager</h1>
    
    <!-- Student Information Section -->
    <div class="student-info">
        <p><strong>Project:</strong> Task Manager</p>
        <p><strong>Name:</strong> Mustapha Salamat Wuraola</p>
        <p><strong>Email:</strong> mustaphawuraola01@gmail.com</p>
        <p><strong>Student No:</strong> STUFD1BE14F</p>
    </div>

    <div class="input-box">
        <input type="text" id="taskInput" placeholder="Enter a task">
        <button onclick="addTask()">Add</button>
    </div>

    <ul id="taskList"></ul>
</div>

<script src="script.js"></script>
</body>
</html>