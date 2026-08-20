$res = Invoke-WebRequest -Uri "http://localhost:4173" -UseBasicParsing
Write-Output "Status: $($res.StatusCode)"
Write-Output "Length: $($res.Content.Length)"

$images = @("hero_mockup.jpg", "vaelora.jpg", "nexora.jpg", "orenza.jpg", "stronger.jpg", "luxora.jpg", "flavorhouse.jpg", "founder.jpg", "contact_portal.jpg")
foreach ($img in $images) {
    $imgRes = Invoke-WebRequest -Uri "http://localhost:4173/assets/images/$img" -UseBasicParsing
    Write-Output "Image $img -> Status: $($imgRes.StatusCode), Size: $($imgRes.Content.Length) bytes"
}

$cssFiles = @("main.css", "components.css", "animations.css")
foreach ($css in $cssFiles) {
    $cssRes = Invoke-WebRequest -Uri "http://localhost:4173/css/$css" -UseBasicParsing
    Write-Output "CSS $css -> Status: $($cssRes.StatusCode)"
}

$jsFiles = @("audio.js", "cursor.js", "portfolio.js", "calculator.js", "app.js")
foreach ($js in $jsFiles) {
    $jsRes = Invoke-WebRequest -Uri "http://localhost:4173/js/$js" -UseBasicParsing
    Write-Output "JS $js -> Status: $($jsRes.StatusCode)"
}
