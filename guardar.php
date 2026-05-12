<?php
include("conexion.php");

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $titulo       = mysqli_real_escape_string($conexion, $_POST['titulo']);
    $prioridad    = mysqli_real_escape_string($conexion, $_POST['prioridad']);
    $descripcion  = mysqli_real_escape_string($conexion, $_POST['descripcion']);
    $fecha_limite = mysqli_real_escape_string($conexion, $_POST['fecha_limite']);

    $sql = "INSERT INTO tareas (titulo, descripcion, prioridad, fecha_limite) 
            VALUES ('$titulo', '$descripcion', '$prioridad', '$fecha_limite')";

    if (mysqli_query($conexion, $sql)) {
        header("Location: index.html");
    } else {
        echo "Error: " . mysqli_error($conexion);
    }
    mysqli_close($conexion);
}
?>