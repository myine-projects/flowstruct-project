# Build Lento no StructFlow

Este guia ajuda quando `npm run build` fica muito lento (10+ minutos) ou parece travado.

## 1) Limpar processos Node presos

```powershell
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
```

## 2) Limpar cache de build local

```powershell
Remove-Item -Recurse -Force .next
```

Se der erro de permissao, feche terminal/dev server e rode novamente.

## 3) Confirmar estado base

```powershell
npm run lint
```

Se o lint falhar, corrija antes de rodar build.

## 4) Rodar build limpo (uma tentativa por vez)

```powershell
npx next build --no-lint
```

Evite iniciar outro build em paralelo enquanto esse estiver rodando.

## 5) Verificar se travou de verdade

```powershell
Get-Process | Where-Object { $_.ProcessName -like '*node*' } | Select-Object ProcessName,Id,CPU,StartTime
```

- Se existir processo `node` com CPU subindo: ainda esta processando.
- Se CPU ficar praticamente parada por varios minutos: pode estar preso.

## 6) Quando estiver preso

1. Mate processos `node`.
2. Rode novamente o passo 4.
3. Se repetir, reinicie a maquina e tente de novo.

## 7) Boas praticas para reduzir lentidao

- Evitar rodar build com muitas abas/processos pesados em paralelo.
- Evitar interromper o build repetidamente (isso deixa processos orfaos).
- Fazer builds apos pequenas mudancas, nao apenas depois de um lote muito grande.

