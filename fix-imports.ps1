# PowerShell script to fix import paths in ERP application
$ErrorActionPreference = "Stop"

Write-Host "Starting import path fixes..." -ForegroundColor Green

# Define the files that need import path fixes
$filesToFix = @(
    "src\pages\MIS\PerformanceAnalytics.jsx",
    "src\pages\MIS\BranchReports.jsx",
    "src\pages\MIS\PARAnalysis.jsx",
    "src\pages\MIS\LoanAgingReports.jsx",
    "src\pages\MIS\KPIDashboard.jsx",
    "src\pages\Audit\RiskAssessment.jsx",
    "src\pages\Audit\ComplianceMonitoring.jsx",
    "src\pages\Audit\AuditReports.jsx",
    "src\pages\UserManagement\UserAccounts.jsx",
    "src\pages\UserManagement\RolePermissions.jsx",
    "src\pages\UserManagement\AccessControl.jsx",
    "src\pages\UserManagement\ActivityLogs.jsx",
    "src\pages\DigitalChannels\OnlineBanking.jsx",
    "src\pages\DigitalChannels\MobileBanking.jsx",
    "src\pages\DigitalChannels\ATMManagement.jsx",
    "src\pages\DigitalChannels\ChannelReports.jsx",
    "src\pages\CRM\CustomerProfiles.jsx",
    "src\pages\CRM\LeadManagement.jsx",
    "src\pages\CRM\CampaignManagement.jsx",
    "src\pages\CRM\CustomerAnalytics.jsx",
    "src\pages\Document\DocumentManagement.jsx",
    "src\pages\Document\KYCVerification.jsx",
    "src\pages\Document\DocumentTemplates.jsx",
    "src\pages\Document\DocumentReports.jsx"
)

# Define the replacements
$replacements = @{
    "from '../../components/DataTable';" = "from '../../components/common/DataTable';"
    "from '../../components/ExportButtons';" = "from '../../components/common/ExportButtons';"
    "from '../../components/Modal';" = "from '../../components/common/Modal';"
    "from '../../components/StatCard';" = "from '../../components/common/StatCard';"
}

$totalFiles = 0
$successCount = 0

foreach ($file in $filesToFix) {
    $fullPath = Join-Path (Get-Location) $file
    
    if (Test-Path $fullPath) {
        $totalFiles++
        Write-Host "Fixing: $file" -ForegroundColor Yellow
        
        try {
            $content = Get-Content $fullPath -Raw -Encoding UTF8
            $originalContent = $content
            
            foreach ($pattern in $replacements.Keys) {
                $replacement = $replacements[$pattern]
                $content = $content -replace [regex]::Escape($pattern), $replacement
            }
            
            if ($content -ne $originalContent) {
                Set-Content -Path $fullPath -Value $content -Encoding UTF8 -NoNewline
                Write-Host "  ✓ Fixed import paths in $file" -ForegroundColor Green
                $successCount++
            } else {
                Write-Host "  - No changes needed in $file" -ForegroundColor Gray
            }
        }
        catch {
            Write-Host "  ✗ Error fixing $file`: $_" -ForegroundColor Red
        }
    } else {
        Write-Host "  ! File not found: $file" -ForegroundColor Magenta
    }
}

Write-Host "`nImport path fixes completed!" -ForegroundColor Green
Write-Host "Files processed: $totalFiles" -ForegroundColor Cyan
Write-Host "Files modified: $successCount" -ForegroundColor Cyan

# Check if uuid package is installed
Write-Host "`nChecking for required packages..." -ForegroundColor Yellow

$packageJsonPath = "package.json"
if (Test-Path $packageJsonPath) {
    $packageContent = Get-Content $packageJsonPath -Raw | ConvertFrom-Json
    
    $missingPackages = @()
    
    if (-not ($packageContent.dependencies.uuid -or $packageContent.devDependencies.uuid)) {
        $missingPackages += "uuid"
    }
    
    if ($missingPackages.Count -gt 0) {
        Write-Host "Missing packages detected: $($missingPackages -join ', ')" -ForegroundColor Red
        Write-Host "Please run: npm install $($missingPackages -join ' ')" -ForegroundColor Yellow
    } else {
        Write-Host "All required packages are installed." -ForegroundColor Green
    }
} else {
    Write-Host "package.json not found - please ensure you're in the project root directory" -ForegroundColor Red
}

Write-Host "`nScript completed successfully!" -ForegroundColor Green