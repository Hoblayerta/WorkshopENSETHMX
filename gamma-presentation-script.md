# Workshop ENS - Script para Gamma AI

Crea una presentación profesional de 4 diapositivas sobre integración de ENS en dApps.

---

## Diapositiva 1: ¿Qué es ENS?

**Título:** Ethereum Name Service: DNS para Web3

**Contenido:**
- ENS transforma direcciones complejas (0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb) en nombres legibles (vitalik.eth)
- Funciona como el DNS tradicional, pero descentralizado y en blockchain
- Permite asociar:
  - Nombres legibles a direcciones de wallets
  - Avatares NFT
  - Información de perfil (Twitter, GitHub, email)
  - Direcciones multi-chain (ETH, BTC, SOL)

**Visual sugerido:**
- Comparación lado a lado:
  - Dirección: 0x742d35...bEb ❌
  - ENS: vitalik.eth ✅

---

## Diapositiva 2: Hooks Críticos de Wagmi para ENS

**Título:** Los 3 Hooks Esenciales para tu dApp

**Contenido:**

### 1. useEnsName - Obtener nombre ENS
```typescript
const { data: ensName } = useEnsName({
  address: '0x742d35...',
  chainId: 1
});
// Resultado: "vitalik.eth"
```

### 2. useEnsAvatar - Obtener avatar del perfil
```typescript
const { data: avatar } = useEnsAvatar({
  name: 'vitalik.eth',
  chainId: 1
});
// Resultado: URL del avatar NFT
```

### 3. useEnsAddress - Resolver ENS a dirección
```typescript
const { data: address } = useEnsAddress({
  name: 'vitalik.eth',
  chainId: 1
});
// Resultado: "0x742d35Cc6634..."
```

**Visual sugerido:**
- Diagrama de flujo mostrando cada hook con input/output

---

## Diapositiva 3: Resolución ENS en Transacciones

**Título:** Enviar Fondos a Nombres ENS

**Contenido:**

### El Problema
Los usuarios quieren enviar ETH a "alice.eth", pero sendTransaction() solo acepta direcciones 0x...

### La Solución: Resolución Automática
```typescript
const handleSend = async () => {
  let toAddress = destInput as `0x${string}`;

  // Detectar si es un nombre ENS
  if (destInput.includes(".eth")) {
    const publicClient = usePublicClient();

    // Resolver ENS a dirección
    const resolved = await publicClient.getEnsAddress({
      name: destInput
    });

    if (resolved) {
      toAddress = resolved;
    }
  }

  // Enviar transacción
  await walletClient.sendTransaction({
    to: toAddress,
    value: parseEther(amount)
  });
};
```

**Flujo:**
1. Usuario ingresa: "alice.eth"
2. Detectamos el ".eth"
3. Resolvemos con getEnsAddress()
4. Obtenemos: "0x123..."
5. Enviamos la transacción

**Visual sugerido:**
- Diagrama de flujo con íconos mostrando conversión ENS → Dirección → TX

---

## Diapositiva 4: Demo & Código Completo

**Título:** Workshop Práctico: Integra ENS en 30 minutos

**Contenido:**

### Stack Tecnológico
- ⚡ Next.js 16 + TypeScript
- 🔗 Wagmi v2 + Viem
- 🎨 Tailwind CSS v4
- 📱 WalletConnect (Reown AppKit)

### Características Implementadas
✅ Conexión de wallet con código QR
✅ Perfil ENS con avatar
✅ Resolución automática de nombres
✅ Envío de transacciones a ENS

### Repositorio
```
github.com/tu-usuario/taller-ens-workshop
```

### Próximos Pasos
1. Clonar el repositorio
2. Configurar Project ID de Reown
3. Conectar tu wallet
4. ¡Enviar tu primera transacción a un nombre ENS!

**Visual sugerido:**
- Screenshot de la dApp funcionando
- QR code al repositorio de GitHub
- Logo de las tecnologías usadas

---

## Notas para Gamma AI:

- Usa tema moderno y profesional con colores relacionados a Ethereum (morado/azul)
- Incluye ejemplos de código con syntax highlighting
- Agrega íconos visuales para cada sección
- Mantén el texto conciso y enfocado en desarrolladores
- Incluye elementos visuales como diagramas de flujo y comparaciones
