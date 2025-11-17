<?php
include "database.php";

$stmt = $conn->prepare("SELECT * FROM quiz_results ORDER BY time_taken DESC");
$stmt -> execute();
$results = $stmt->fetchAll(PDO::FETCH_ASSOC);
?>

<!DOCTYPE html>
<html>
<head>
  <title>Quiz Results</title>
  <style>
    body {
      font-family: Montserrat, sans-serif;
      background: linear-gradient(to left bottom, #1d0447, #951c56);
      margin: 0;
      padding: 0;
      /* display: flex; */
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      color: #fff;
      justify-self: center;
    }

    .container {
      background: rgba(255, 255, 255, 0.4);
      backdrop-filter: blur(0.5rem);
      border-radius: 12px;
      padding: 30px;
      width: 85%;
      max-width: 85%;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    }

    h2 {
      text-align: center;
      margin-bottom: 10px;
      padding-top: 30px;
      color: #fff;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      background-color: rgba(255, 255, 255, 0.9);
      color: #000;
      border-radius: 8px;
      overflow: hidden;
    }

    th, td {
      border: 1px solid #ddd;
      padding: 12px;
      text-align: center;
    }

    th {
      background-color: #4a148c;
      color: #fff;
      font-weight: 600;
    }

    tr:hover {
      background-color: #f3e5f5;
      transition: 0.3s;
    }

    @media (max-width: 768px) {
      .container {
        width: 95%;
        padding: 15px;
      }
      table {
        font-size: 14px;
      }
    }
  </style>
</head>
<body>
  <h2 id="result-header" style="color:white">All Quiz Results</h2>
  <table border = "2">
    <thead>
      <tr>
        <th>Name</th>
        <th>Matric</th>
        <th>Subject</th>
        <th>Score</th>
        <th>Percentage</th>
        <th>Time Completed</th>
      </tr>
    </thead>
    <tbody>
      <?php foreach ($results as $row): ?>
    <tr>
              <td><?= htmlspecialchars($row['fullname']) ?></td>
              <td><?= htmlspecialchars($row['matric']) ?></td>
              <td><?= htmlspecialchars($row['subject']) ?></td>
              <td><?= htmlspecialchars($row['score']) ?></td>
              <td><?= htmlspecialchars($row['percentage']) ?>%</td>
              <td><?= htmlspecialchars($row['time_taken']) ?></td>
            </tr>
      <?php endforeach; ?>
    </tbody>
  </table>
</body>
</html>
