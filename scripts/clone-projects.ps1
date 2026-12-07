<#
.SYNOPSIS
    Clona (ou atualiza) os repositórios independentes dos projetos de dados dentro de ./projects/
.DESCRIPTION
    Útil ao migrar para o computador pessoal: basta clonar o repositório central 'portfolio'
    e executar este script. Ele ignora automaticamente repositórios que ainda não foram criados
    no GitHub e faz 'git pull' nos que já existem localmente.
#>

param(
    [string]$GitHubUser = "david-matias"
)

$ErrorActionPreference = "Continue"
$ProjectsDir = Join-Path $PSScriptRoot "..\projects"

$Repos = @(
    "brazil-trade-intelligence",
    "public-procurement-intelligence",
    "wind-energy-analytics",
    "flight-operations-analytics",
    "ecommerce-data-warehouse",
    "brazil-economic-observatory",
    "industrial-predictive-maintenance",
    "brazil-labor-market-analytics",
    "fuel-price-intelligence",
    "urban-mobility-lakehouse"
)

if (-not (Test-Path $ProjectsDir)) {
    New-Item -ItemType Directory -Path $ProjectsDir | Out-Null
}

foreach ($Repo in $Repos) {
    $Target = Join-Path $ProjectsDir $Repo
    $GitDir = Join-Path $Target ".git"
    $Url = "https://github.com/$GitHubUser/$Repo.git"

    if (Test-Path $GitDir) {
        Write-Host "[SYNC] Atualizando $Repo..." -ForegroundColor Cyan
        git -C $Target pull --ff-only
    }
    else {
        Write-Host "[CHECK] Verificando $Url..." -ForegroundColor DarkGray
        git ls-remote $Url HEAD *> $null
        if ($LASTEXITCODE -eq 0) {
            Write-Host "[CLONE] Clonando $Repo..." -ForegroundColor Green
            git clone $Url $Target
        }
        else {
            if (-not (Test-Path $Target)) {
                New-Item -ItemType Directory -Path $Target | Out-Null
            }
            Write-Host "[SKIP] $Repo ainda não publicado no GitHub (pasta local pronta)." -ForegroundColor Yellow
        }
    }
}

Write-Host "`nConcluído! Estrutura em $ProjectsDir verificada." -ForegroundColor Green
