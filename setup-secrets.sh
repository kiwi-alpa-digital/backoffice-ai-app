#!/bin/bash
# setup-secrets.sh — Ejecutar en terminal
# Añade VERCEL_TOKEN a los secrets de GitHub Actions

echo "Introduce tu Vercel token (vcp_...):"
read -r VERCEL_TOKEN

gh secret set VERCEL_TOKEN \
  --body "$VERCEL_TOKEN" \
  -R kiwi-alpa-digital/backoffice-ai-app

echo "✅ Secret VERCEL_TOKEN configurado"
