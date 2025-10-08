# 🎨 Taller de NFTs en Base Sepolia con Smart Wallets

> **Un taller práctico para aprender Web3 moderno** usando OnchainKit, Smart Wallets y transacciones sin gas (gasless) en Base Network.

---

## 🎯 ¿Qué vas a aprender?

En este taller aprenderás a construir una **dApp moderna** que permite a los usuarios:

- ✨ **Crear Smart Wallets** sin complicaciones técnicas
- 🚀 **Mintear NFTs** sin pagar gas fees (transacciones patrocinadas)
- 🔗 **Conectarse a Base Sepolia** usando las mejores prácticas de Web3
- 🛠️ **Integrar OnchainKit** para una experiencia de usuario superior

---

## 🧠 Conceptos Clave que Dominarás

### 1. Smart Wallets vs EOA (Externally Owned Accounts)
```
EOA (Wallet tradicional)           Smart Wallet
├─ Requiere ETH para gas          ├─ Gas patrocinado ✨
├─ Una clave privada              ├─ Lógica programable
├─ Sin recuperación               ├─ Recuperación social
└─ Experiencia técnica            └─ Experiencia simplificada
```

### 2. Paymaster & Bundler
- **Paymaster**: Paga el gas por ti automáticamente
- **Bundler**: Agrupa y ejecuta operaciones de Smart Wallets
- **Resultado**: Usuario nunca ve gas fees ni complejidad técnica

### 3. OnchainKit Integration
- SDK oficial de Coinbase para Web3
- Abstrae la complejidad de wallets y transacciones
- Interfaz unificada para Base Network

---

## 🚀 Configuración del Taller

### Paso 1: Preparar el Entorno
```bash
# Clonar el proyecto
git clone <tu-repo>
cd basecdp-frontend

# Instalar dependencias
npm install
```

### Paso 2: Configurar Variables de Entorno
```bash
# Crear archivo de configuración
cp .env.local.example .env.local
```

Edita `.env.local` con tus credenciales:
```env
# 🔑 Tu API Key de Coinbase Developer Platform
NEXT_PUBLIC_ONCHAINKIT_API_KEY=tu_api_key_aqui

# 🌐 Endpoints de Base Sepolia
NEXT_PUBLIC_RPC_URL=https://sepolia.base.org
NEXT_PUBLIC_PAYMASTER_URL=https://api.developer.coinbase.com/rpc/v1/base/JzGBKChSsGFd3uaDxB9xODoal1kO2IWG
```

### Paso 3: Obtener tu API Key
1. Ve a [Coinbase Developer Platform](https://portal.cdp.coinbase.com/)
2. Crea un proyecto nuevo
3. Genera una API Key para OnchainKit
4. Reemplaza `tu_api_key_aqui` en `.env.local`

---

## 🏗️ Arquitectura del Proyecto

```
📦 Smart Wallet NFT Minter
├── 🎨 Frontend (Next.js + TypeScript)
│   ├── Smart Wallet Connection
│   ├── NFT Minting Interface
│   └── Transaction Status
├── 🔗 Smart Contract
│   ├── Dirección: 0x804b75072AB28AD2B7A5eA9bCCe2834619198a04
│   ├── Red: Base Sepolia
│   └── Función: mintItem(address, string)
└── ⚡ Paymaster Integration
    ├── Gas Sponsorship
    ├── Transaction Bundling
    └── OnchainKit SDK
```

---

## 📚 Módulos del Taller

### Módulo 1: Fundamentos de Smart Wallets
**🎯 Objetivo**: Entender la diferencia entre EOA y Smart Wallets

**🔍 Explorar**:
```typescript
// src/hooks/useSmartWallet.ts
const isSmartWallet = await detectWalletType(address);
```

**✅ Ejercicio**:
1. Conecta una wallet tradicional (MetaMask)
2. Observa cómo se detecta como EOA
3. Crea una Smart Wallet con OnchainKit
4. Compara ambas experiencias

### Módulo 2: Configuración de Providers
**🎯 Objetivo**: Configurar el entorno Web3 con OnchainKit

**🔍 Explorar**:
```typescript
// src/components/providers.tsx
<OnchainKitProvider
  apikey={process.env.NEXT_PUBLIC_ONCHAINKIT_API_KEY}
  chain={baseSepolia}
  paymasterAndBundlerUrl={paymasterUrl}
>
```

**✅ Ejercicio**:
1. Analiza la configuración de providers
2. Identifica cada parámetro de configuración
3. Prueba modificar la red (¿qué pasa?)

### Módulo 3: Conexión de Wallets
**🎯 Objetivo**: Implementar conexión de Smart Wallets

**🔍 Explorar**:
```typescript
// src/components/WalletConnect.tsx
const WalletConnect = () => {
  const wallet = useWallet();
  const smartWallet = useSmartWallet();
  
  return (
    <WalletProvider>
      <ConnectWallet />
    </WalletProvider>
  );
};
```

**✅ Ejercicio**:
1. Conecta diferentes tipos de wallets
2. Observa los mensajes de advertencia para EOA
3. Experimenta con la creación de Smart Wallets

### Módulo 4: Minteo de NFTs
**🎯 Objetivo**: Ejecutar transacciones patrocinadas

**🔍 Explorar**:
```typescript
// src/components/NFTMinter.tsx
const mintNFT = async (tokenURI: string) => {
  const txRequest = {
    to: NFT_CONTRACT_ADDRESS,
    data: encodeFunctionData({
      abi: NFT_ABI,
      functionName: 'mintItem',
      args: [address, tokenURI]
    })
  };
  
  // ✨ Transacción patrocinada automáticamente
  await wallet.sendTransaction(txRequest);
};
```

**✅ Ejercicio**:
1. Mintea tu primer NFT con Smart Wallet
2. Observa que no pagas gas
3. Intenta con EOA (debería fallar o requerir gas)
4. Verifica el NFT en BaseScan

---

## 🎮 Ejercicios Prácticos

### Ejercicio 1: Detector de Wallet Types
**Dificultad**: 🟢 Principiante

Crea una función que muestre claramente:
- Tipo de wallet conectada
- Si es compatible con patrocinio de gas
- Balance de ETH (para EOA)

### Ejercicio 2: Galería de NFTs
**Dificultad**: 🟡 Intermedio

Extiende la aplicación para:
- Mostrar NFTs del usuario
- Listar transacciones recientes
- Mostrar gas ahorrado

### Ejercicio 3: Metadata Dinámico
**Dificultad**: 🟠 Avanzado

Implementa:
- Upload de imágenes a IPFS
- Generación automática de metadata
- Preview del NFT antes de mintear

---

## 🔧 Stack Tecnológico

| Tecnología | Propósito | Documentación |
|------------|-----------|---------------|
| **Next.js 15** | Framework React moderno | [Docs](https://nextjs.org) |
| **OnchainKit** | SDK de Coinbase para Web3 | [Docs](https://onchainkit.xyz) |
| **Wagmi** | Hooks React para Ethereum | [Docs](https://wagmi.sh) |
| **Viem** | Cliente Ethereum TypeScript | [Docs](https://viem.sh) |
| **Base Network** | Layer 2 escalable | [Docs](https://docs.base.org) |
| **TypeScript** | Tipado estático | [Docs](https://typescriptlang.org) |

---

## 🛡️ Conceptos de Seguridad

### ✅ Buenas Prácticas Implementadas
- ✨ **Validación de Smart Wallet**: Solo Smart Wallets pueden usar patrocinio
- 🔒 **API Key Protection**: Variables de entorno para credenciales
- 🌐 **Network Verification**: Verificación de red Base Sepolia
- 📝 **Type Safety**: TypeScript para prevenir errores

### ⚠️ Limitaciones Conocidas
- 🧪 **Solo Testnet**: Base Sepolia únicamente
- 💳 **Smart Wallet Only**: EOA no compatible con paymaster
- 🔑 **API Key Required**: Necesaria para OnchainKit

---

## 🚀 Siguientes Pasos

Después de completar este taller:

1. **🏗️ Mainnet Deployment**: Migra a Base Mainnet
2. **🎨 Advanced UI**: Implementa componentes más complejos
3. **📊 Analytics**: Añade métricas y análisis
4. **🔗 Cross-Chain**: Explora bridges y multi-chain
5. **🤖 Smart Contract Development**: Crea tus propios contratos

---

## 🆘 Resolución de Problemas

### Error: "Wallet not supported"
```typescript
// Solución: Verificar tipo de wallet
const isSmartWallet = await smartWallet.isSmartWallet();
if (!isSmartWallet) {
  console.warn("Use Smart Wallet for gas sponsorship");
}
```

### Error: "API Key invalid"
```bash
# Solución: Verificar variables de entorno
echo $NEXT_PUBLIC_ONCHAINKIT_API_KEY
```

### Error: "Transaction failed"
```typescript
// Solución: Verificar configuración de paymaster
const paymasterUrl = process.env.NEXT_PUBLIC_PAYMASTER_URL;
```

---

## 🤝 Comunidad y Soporte

- 📖 **Documentación**: [OnchainKit Docs](https://onchainkit.xyz)
- 💬 **Discord**: [Base Community](https://discord.gg/base)
- 🐦 **Twitter**: [@base](https://twitter.com/base)
- 📧 **Issues**: Abre un issue en este repositorio

---

## 📄 Licencia

Este taller está bajo la Licencia MIT. ¡Úsalo, modifícalo y compártelo libremente!

---

<div align="center">

**🎉 ¡Felicidades! Has completado el taller de NFTs en Base Sepolia**

*Ahora eres parte del futuro de Web3 con Smart Wallets y transacciones sin gas* ✨

[🚀 Despliega tu Proyecto](https://vercel.com) | [📚 Aprende Más](https://onchainkit.xyz) | [🤝 Únete a la Comunidad](https://discord.gg/base)

</div>