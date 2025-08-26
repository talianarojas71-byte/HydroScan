 <?php
header('Content-Type: application/json');

// Coloca aquí tu clave API de Gemini
$api_key = 'TU_API_KEY'; // ⚠️ Reemplaza esto por tu clave real

$data = json_decode(file_get_contents('php://input'), true);
$text = $data['text'] ?? '';

if (empty($text)) {
    echo json_encode(['error' => 'No se proporcionó texto de entrada']);
    exit;
}

$url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=' . $api_key;

$requestData = [
    'contents' => [
        [
            'parts' => [
                ['text' => $text]
            ]
        ]
    ]
];

$curl = curl_init();
curl_setopt_array($curl, [
    CURLOPT_URL => $url,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode($requestData),
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json'
    ]
]);

$response = curl_exec($curl);

if (curl_errno($curl)) {
    echo json_encode(['error' => 'Error en cURL: ' . curl_error($curl)]);
} else {
    $result = json_decode($response, true);

    if (isset($result['candidates'][0]['content']['parts'][0]['text'])) {
        echo json_encode(['text' => $result['candidates'][0]['content']['parts'][0]['text']]);
    } else {
        echo json_encode(['error' => 'No se pudo obtener una respuesta válida de la API', 'raw_response' => $response]);
    }
}

curl_close($curl);