<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Кому отправляем письмо
    $to = "smokode@mail.ru";
    $subject = "Клиент SMOKODE";

    // Собираем данные формы
    $message = "<html><body style='font-family: Arial, sans-serif;'>";
    $message .= "<h2>Новый клиент SMOKODE</h2>";
    $message .= "<hr>";

    foreach ($_POST as $key => $value) {
        $safe_key = htmlspecialchars($key, ENT_QUOTES, 'UTF-8');
        $safe_value = nl2br(htmlspecialchars($value, ENT_QUOTES, 'UTF-8'));
        $message .= "<p><strong>{$safe_key}:</strong> {$safe_value}</p>";
    }

    $message .= "</body></html>";

    // Заголовки письма
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $headers .= "From: SMOKODE <no-reply@smokode.com>\r\n";

    // Отправляем
    if (mail($to, $subject, $message, $headers)) {
        echo "OK";
    } else {
        http_response_code(500);
        echo "Ошибка: не удалось отправить письмо.";
    }
} else {
    http_response_code(403);
    echo "Доступ запрещён.";
}
?>
