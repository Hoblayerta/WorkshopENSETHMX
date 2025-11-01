# Tutorial Paso a Paso: Construir una dApp con ENS desde Cero

Este tutorial te guiará línea por línea para construir una dApp completa con integración de ENS, WalletConnect y envío de transacciones.

---

## 📋 Prerequisitos

- Node.js 18+ o Bun instalado
- Editor de código (VS Code recomendado)
- Wallet de Ethereum (MetaMask, Rainbow, etc.)
- Conocimientos básicos de React y TypeScript

---

## Paso 1: Crear el Proyecto Next.js

### 1.1 Inicializar proyecto

```bash
# Crear nuevo proyecto Next.js con TypeScript
bunx create-next-app@latest my-ens-dapp --typescript --tailwind --app --no-src-dir

# Navegar al proyecto
cd my-ens-dapp
```

**¿Qué hace esto?**
- Crea un proyecto Next.js 16 con App Router
- Configura TypeScript automáticamente
- Instala y configura Tailwind CSS v4
- No usa directorio `/src` (todo en `/app`)

---

## Paso 2: Instalar Dependencias Web3

### 2.1 Instalar Wagmi, Viem y TanStack Query

```bash
bun add wagmi viem @tanstack/react-query
```

**¿Para qué sirve cada paquete?**
- `wagmi`: React Hooks para Ethereum
- `viem`: Librería TypeScript para blockchain (reemplaza ethers.js)
- `@tanstack/react-query`: Manejo de estado asíncrono (requerido por Wagmi)

### 2.2 Instalar Reown AppKit (WalletConnect)

```bash
bun add @reown/appkit @reown/appkit-adapter-wagmi
```

**¿Para qué sirve?**
- `@reown/appkit`: UI components para WalletConnect
- `@reown/appkit-adapter-wagmi`: Integración Wagmi + WalletConnect

---

## Paso 3: Configurar Tailwind CSS v4

### 3.1 Actualizar PostCSS

Edita `postcss.config.mjs`:

```javascript
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

### 3.2 Instalar plugin de Tailwind

```bash
bun add -D @tailwindcss/postcss
```

### 3.3 Eliminar configuración antigua (si existe)

```bash
rm tailwind.config.js  # Si existe, eliminarlo
```

### 3.4 Actualizar globals.css

Edita `app/globals.css`:

```css
@import "tailwindcss";

:root {
  --background: #ffffff;
  --foreground: #171717;
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: Arial, Helvetica, sans-serif;
}
```

---

## Paso 4: Configurar Variables de Entorno

### 4.1 Crear archivo `.env.local`

```bash
touch .env.local
```

### 4.2 Obtener Project ID de Reown

1. Ve a [cloud.reown.com](https://cloud.reown.com)
2. Crea una cuenta (gratis)
3. Crea un nuevo proyecto
4. Copia el **Project ID**

### 4.3 Agregar Project ID

Edita `.env.local`:

```bash
# Get your project ID from https://cloud.reown.com
NEXT_PUBLIC_PROJECT_ID=tu_project_id_aqui
```

**⚠️ Importante:** El `.env.local` ya está en `.gitignore` por defecto

---

## Paso 5: Configurar Wagmi + WalletConnect

### 5.1 Editar `app/layout.tsx`

Reemplaza todo el contenido con:

```typescript
// app/layout.tsx
'use client';

import React from 'react';
import { createAppKit } from '@reown/appkit/react';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';
import { mainnet } from '@reown/appkit/networks';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider } from 'wagmi';
import './globals.css';

// 1. Get projectId from https://cloud.reown.com
const projectId = process.env.NEXT_PUBLIC_PROJECT_ID || '';

// 2. Set up Wagmi adapter
const wagmiAdapter = new WagmiAdapter({
  networks: [mainnet],
  projectId,
});

// 3. Create modal
createAppKit({
  adapters: [wagmiAdapter],
  networks: [mainnet],
  projectId,
  metadata: {
    name: 'Mi DApp ENS',
    description: 'DApp con ENS y WalletConnect',
    url: 'https://myapp.com',
    icons: ['https://avatars.githubusercontent.com/u/37784886']
  },
  features: {
    analytics: false,
  }
});

const queryClient = new QueryClient();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <WagmiProvider config={wagmiAdapter.wagmiConfig}>
          <QueryClientProvider client={queryClient}>
            {children}
          </QueryClientProvider>
        </WagmiProvider>
      </body>
    </html>
  );
}
```

**📝 Explicación línea por línea:**

```typescript
const projectId = process.env.NEXT_PUBLIC_PROJECT_ID || '';
```
- Lee el Project ID del archivo `.env.local`

```typescript
const wagmiAdapter = new WagmiAdapter({
  networks: [mainnet],
  projectId,
});
```
- Crea adaptador de Wagmi configurado para Ethereum Mainnet

```typescript
createAppKit({
  adapters: [wagmiAdapter],
  networks: [mainnet],
  projectId,
  metadata: { ... }
});
```
- Crea el modal de WalletConnect con metadatos de tu dApp

```typescript
<WagmiProvider config={wagmiAdapter.wagmiConfig}>
  <QueryClientProvider client={queryClient}>
    {children}
  </QueryClientProvider>
</WagmiProvider>
```
- Envuelve la app con providers necesarios para Wagmi y React Query

---

## Paso 6: Crear Componente de Perfil ENS

### 6.1 Crear directorio de componentes

```bash
mkdir -p app/components
```

### 6.2 Crear `app/components/EnsProfile.tsx`

```typescript
// app/components/EnsProfile.tsx
'use client';

import React from "react";
import { useAccount, useEnsName, useEnsAvatar } from "wagmi";

export const EnsProfile: React.FC = () => {
  const { address } = useAccount();
  const { data: name } = useEnsName({ address, chainId: 1 });
  const { data: avatar } = useEnsAvatar({ name, chainId: 1 });

  return (
    <div className="flex items-center gap-2">
      {avatar && <img src={avatar} className="h-8 w-8 rounded-full" alt="ENS Avatar" />}
      <div className="flex flex-col leading-none">
        <span className="font-semibold">{name ?? address}</span>
        <span className="text-grey text-sm">{address}</span>
      </div>
    </div>
  );
};
```

**📝 Explicación de los Hooks:**

```typescript
const { address } = useAccount();
```
- Obtiene la dirección de la wallet conectada

```typescript
const { data: name } = useEnsName({ address, chainId: 1 });
```
- Busca el nombre ENS asociado a la dirección
- `chainId: 1` = Ethereum Mainnet (ENS solo existe en mainnet)

```typescript
const { data: avatar } = useEnsAvatar({ name, chainId: 1 });
```
- Obtiene el avatar NFT configurado en el perfil ENS

```typescript
{name ?? address}
```
- Muestra el nombre ENS si existe, sino muestra la dirección

---

## Paso 7: Crear Página Principal con Envío de Fondos

### 7.1 Editar `app/page.tsx`

Reemplaza todo el contenido con:

```typescript
'use client';

import React, { useState } from "react";
import { EnsProfile } from "./components/EnsProfile";
import { useAccount, usePublicClient, useWalletClient } from "wagmi";
import { parseEther } from "viem";

export default function HomePage() {
  const { isConnected } = useAccount();
  const publicClient = usePublicClient();
  const { data: walletClient } = useWalletClient();
  const [destInput, setDestInput] = useState("");
  const [amount, setAmount] = useState("");
  const [txHash, setTxHash] = useState<string | null>(null);

  const handleSend = async () => {
    if (!isConnected || !walletClient || !publicClient) {
      alert("Por favor conecta tu wallet primero.");
      return;
    }

    let toAddress = destInput as `0x${string}`;

    // Si parece un ENS (por ejemplo contiene ".eth"), lo resolvemos
    if (destInput.includes(".eth")) {
      const resolved = await publicClient.getEnsAddress({ name: destInput });
      if (!resolved) {
        alert("ENS no válida o no resolvió a una dirección.");
        return;
      }
      toAddress = resolved;
    }

    try {
      const hash = await walletClient.sendTransaction({
        to: toAddress,
        value: parseEther(amount),
      });

      setTxHash(hash);
      await publicClient.waitForTransactionReceipt({ hash });
      alert("¡Transacción confirmada! Hash: " + hash);
    } catch (error) {
      console.error("Transaction failed:", error);
      alert("Error en la transacción");
    }
  };

  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">Mi DApp en Scroll Network</h1>

      {/* Botón de WalletConnect */}
      <div className="mb-6">
        <appkit-button />
      </div>

      <EnsProfile />

      <div className="mt-8">
        <h2 className="text-xl">Enviar fondos</h2>
        <input
          type="text"
          placeholder="Dirección o ENS (ej: nombre.eth)"
          value={destInput}
          onChange={(e) => setDestInput(e.target.value)}
          className="border p-2 mt-2 w-full"
        />
        <input
          type="text"
          placeholder="Cantidad en ETH"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border p-2 mt-2 w-full"
        />
        <button
          onClick={handleSend}
          className="mt-2 bg-blue-500 text-white p-2 rounded"
        >
          Enviar
        </button>

        {txHash && (
          <div className="mt-4">
            Hash de la transacción: {txHash}
          </div>
        )}
      </div>
    </main>
  );
}
```

**📝 Explicación del flujo de envío:**

### Estados del componente
```typescript
const [destInput, setDestInput] = useState(""); // Dirección o ENS destino
const [amount, setAmount] = useState(""); // Cantidad a enviar
const [txHash, setTxHash] = useState<string | null>(null); // Hash de TX
```

### Hooks de Wagmi
```typescript
const { isConnected } = useAccount(); // ¿Está conectada la wallet?
const publicClient = usePublicClient(); // Para leer blockchain
const { data: walletClient } = useWalletClient(); // Para escribir/firmar TX
```

### Resolución de ENS
```typescript
if (destInput.includes(".eth")) {
  const resolved = await publicClient.getEnsAddress({ name: destInput });
  if (!resolved) {
    alert("ENS no válida");
    return;
  }
  toAddress = resolved;
}
```
- Detecta si el usuario ingresó un nombre ENS (contiene `.eth`)
- Usa `getEnsAddress()` para convertir `vitalik.eth` → `0x742d35...`

### Envío de transacción
```typescript
const hash = await walletClient.sendTransaction({
  to: toAddress,
  value: parseEther(amount), // Convierte "0.1" → wei
});
```

### Esperar confirmación
```typescript
await publicClient.waitForTransactionReceipt({ hash });
alert("¡Transacción confirmada! Hash: " + hash);
```

### Botón de conexión
```typescript
<appkit-button />
```
- Web Component de Reown AppKit
- Muestra botón "Connect Wallet" y modal con código QR

---

## Paso 8: Ejecutar el Proyecto

### 8.1 Iniciar servidor de desarrollo

```bash
bun run dev
```

### 8.2 Abrir en navegador

Abre [http://localhost:3000](http://localhost:3000)

### 8.3 Probar funcionalidades

1. **Conectar wallet:**
   - Click en botón "Connect Wallet"
   - Escanea QR con tu wallet móvil o conecta wallet de escritorio

2. **Ver perfil ENS:**
   - Si tu wallet tiene un nombre ENS, se mostrará automáticamente
   - Si no, verás tu dirección `0x...`

3. **Enviar a nombre ENS:**
   - Ingresa un nombre ENS (ej: `vitalik.eth`)
   - Ingresa cantidad (ej: `0.001`)
   - Click "Enviar"
   - Confirma en tu wallet

---

## Paso 9: Solución de Problemas Comunes

### ❌ Error: "Port 3000 is in use"

**Solución:**
```bash
# Matar proceso en puerto 3000
lsof -ti:3000 | xargs kill -9

# O usar otro puerto
bun run dev --port 3001
```

### ❌ Error: Tailwind CSS no funciona

**Verificar:**
```bash
# Debe existir postcss.config.mjs con @tailwindcss/postcss
cat postcss.config.mjs

# NO debe existir tailwind.config.js (Tailwind v3)
ls tailwind.config.js  # Debe dar error "No such file"
```

**Solución:**
```bash
# Limpiar cache
rm -rf .next node_modules
bun install
bun run dev
```

### ❌ Error: "Module not found: Can't resolve 'wagmi'"

**Solución:**
```bash
# Reinstalar dependencias
bun add wagmi viem @tanstack/react-query
```

### ❌ Error: ENS no resuelve

**Verificar:**
- Estás en Ethereum Mainnet (`chainId: 1`)
- El nombre ENS existe y está configurado
- Tienes conexión a internet (RPC público)

---

## Paso 10: Optimizaciones y Mejoras

### 10.1 Agregar Loading States

```typescript
const { data: name, isLoading } = useEnsName({ address, chainId: 1 });

if (isLoading) return <div>Cargando perfil...</div>;
```

### 10.2 Manejo de Errores Mejorado

```typescript
const { data: name, isError, error } = useEnsName({ address, chainId: 1 });

if (isError) return <div>Error: {error?.message}</div>;
```

### 10.3 Validación de Input

```typescript
const isValidEns = destInput.endsWith('.eth');
const isValidAddress = destInput.startsWith('0x') && destInput.length === 42;

if (!isValidEns && !isValidAddress) {
  alert("Ingresa una dirección o nombre ENS válido");
  return;
}
```

### 10.4 Agregar más redes

```typescript
import { mainnet, sepolia } from '@reown/appkit/networks';

const wagmiAdapter = new WagmiAdapter({
  networks: [mainnet, sepolia], // Soportar testnet también
  projectId,
});
```

---

## 🎉 Resultado Final

Has construido una dApp completa con:

✅ **Conexión de Wallet** con código QR (WalletConnect)
✅ **Perfil ENS** con nombre y avatar
✅ **Resolución automática** de nombres ENS
✅ **Envío de transacciones** a direcciones o nombres ENS
✅ **Stack moderno** Next.js 16 + Wagmi v2 + Viem

---

## 📚 Próximos Pasos

1. **Agregar más features:**
   - Historial de transacciones
   - Balance de tokens ERC-20
   - Múltiples redes (Polygon, Arbitrum, etc.)

2. **Mejorar UI:**
   - Componentes personalizados
   - Animaciones
   - Dark mode

3. **Deploy:**
   - Vercel (recomendado para Next.js)
   - Netlify
   - GitHub Pages (con export estático)

4. **Testing:**
   - Pruebas con testnet (Sepolia)
   - Unit tests con Vitest
   - E2E tests con Playwright

---

## 🔗 Recursos Útiles

- [Documentación Wagmi](https://wagmi.sh)
- [Documentación Viem](https://viem.sh)
- [ENS Docs](https://docs.ens.domains/)
- [Reown AppKit](https://docs.reown.com/appkit)
- [Next.js Docs](https://nextjs.org/docs)

---

## 💡 Tips Finales

1. **Usa testnet primero:** Prueba en Sepolia antes de mainnet
2. **Nunca compartas tu Private Key:** Usa wallets de prueba
3. **Revisa gas fees:** Pueden ser caros en mainnet
4. **Lee la documentación:** Los hooks de Wagmi tienen muchas opciones
5. **Únete a la comunidad:** Discord de Wagmi y ENS

---

¡Felicidades! Has completado el tutorial 🚀
