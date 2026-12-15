
$root = "C:\PI220-DOCUMENTS\DOCUMENTS"

$categories = @(
"000 - OFFICIAL PI220 COMMUNICATIONS",
"001 - OFFICIAL PI220 LEGALITIES AND COMPLAINTS",
"002 - OFFICIAL PI220 POLITICAL AND LAWMAKING INITIATIVES",
"003 - OFFICIAL PI220 PUBLIC DEVELOPMENT PROJECTS",
"004 - OFFICIAL PI220 NATIVE DEVELOPMENT PROJECTS (SENTIENT 002)",
"005 - OFFICIAL PI220 ENGINEERING AND SCIENTIFIC PAPERS",
"006 - OFFICIAL PI220 PUBLIC FINANCIAL AUDIT REGISTRIES",
"007 - OFFICIAL PI220 OTHER DOCUMENTATION AND ACTION",
"008 - OFFICIAL PI220 INTERNAL DOCUMENTATION PLANS AND PROJECTS"
)

$publicFolders = @(
"00 INCOMING",
"01 WORKING",
"02 APPROVED",
"03 PUBLISHED",
"04 ARCHIVED",
"05 SUPPORTING MATERIAL"
)

$internalFolders = @(
"00 INCOMING",
"01 WORKING",
"02 REVIEW",
"03 APPROVED INTERNAL",
"04 ARCHIVED",
"05 RESTRICTED MATERIAL"
)

$verified = 0
$failed = 0

foreach ($category in $categories) {

    $categoryPath = Join-Path $root $category

    if (-not (Test-Path $categoryPath)) {
        Write-Host "MISSING CATEGORY: $category"
        $failed++
        continue
    }

    if ($category.StartsWith("008")) {
        $folders = $internalFolders
    }
    else {
        $folders = $publicFolders
    }

    foreach ($folder in $folders) {

        $path = Join-Path $categoryPath $folder

        if (-not (Test-Path $path)) {
            New-Item -ItemType Directory -Path $path | Out-Null
        }

        if (Test-Path $path) {
            $verified++
            Write-Host "VERIFIED: $category\$folder"
        }
        else {
            $failed++
            Write-Host "FAILED: $category\$folder"
        }
    }
}

Write-Host ""
Write-Host "PI220-DOCUMENTS DIRECTORY REPORT"
Write-Host "Verified: $verified"
Write-Host "Failed: $failed"
