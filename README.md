# Taller de ENS (Ethereum Name Service) - Workshop

Aprende a integrar ENS en tu dApp de forma práctica con este taller completo que incluye resolución de nombres, perfiles y envío de transacciones.

## Descripción

Este workshop te enseña cómo construir una dApp moderna con las siguientes características:

- **Resolución de nombres ENS**: Convierte nombres legibles como `vitalik.eth` en direcciones Ethereum
- **Perfiles ENS**: Muestra avatares y nombres de usuarios conectados
- **WalletConnect**: Conexión de wallets móviles mediante código QR
- **Envío de fondos**: Transacciones a direcciones Ethereum o nombres ENS
- **Stack moderno**: Next.js 16 + Wagmi v2 + Viem + Tailwind CSS v4

## Tecnologías

- **Framework**: [Next.js 16](https://nextjs.org) con App Router
- **Web3**: [Wagmi v2](https://wagmi.sh) + [Viem](https://viem.sh)
- **Wallet**: [Reown AppKit](https://docs.reown.com/appkit) (WalletConnect v2)
- **Estilos**: [Tailwind CSS v4](https://tailwindcss.com)
- **Package Manager**: Bun

## Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/taller-ens-workshop.git
cd taller-ens-workshop
```

2. Instala las dependencias:
```bash
bun install
```

3. Configura tu Project ID de Reown:
   - Ve a [cloud.reown.com](https://cloud.reown.com)
   - Crea un nuevo proyecto
   - Copia el `Project ID`
   - Agrégalo a `.env.local`:
```bash
NEXT_PUBLIC_PROJECT_ID=tu_project_id_aqui
```

4. Inicia el servidor de desarrollo:
```bash
bun run dev
```

5. Abre [http://localhost:3000](http://localhost:3000) en tu navegador

## Características del Workshop

### 1. Conexión de Wallet
- Botón de WalletConnect integrado
- Código QR para wallets móviles
- Soporte para múltiples wallets

### 2. Perfil ENS
- Muestra el nombre ENS del usuario conectado
- Avatar del perfil desde ENS
- Fallback a dirección si no hay ENS

### 3. Envío de Fondos
- Envía ETH a direcciones o nombres ENS
- Resolución automática de nombres ENS
- Confirmación de transacciones on-chain

## Estructura del Proyecto

```
├── app/
│   ├── components/
│   │   └── EnsProfile.tsx    # Componente de perfil ENS
│   ├── layout.tsx             # Configuración de Wagmi + WalletConnect
│   ├── page.tsx               # Página principal con funcionalidad
│   └── globals.css            # Estilos globales
├── .env.local                 # Variables de entorno (crear)
└── package.json
```

## Conceptos que Aprenderás

1. **ENS Basics**
   - ¿Qué es ENS y por qué usarlo?
   - Resolución de nombres a direcciones
   - Lectura de records de texto y avatares

2. **Wagmi Hooks**
   - `useAccount`: Información del usuario conectado
   - `useEnsName`: Obtener nombre ENS de una dirección
   - `useEnsAvatar`: Obtener avatar ENS
   - `usePublicClient`: Interactuar con la blockchain
   - `useWalletClient`: Firmar transacciones

3. **Viem Utilities**
   - `parseEther`: Convertir ETH a wei
   - `getEnsAddress`: Resolver nombres ENS
   - `sendTransaction`: Enviar transacciones
   - `waitForTransactionReceipt`: Esperar confirmaciones

## Ejemplos de Uso

### Resolver un nombre ENS
```typescript
const publicClient = usePublicClient();
const address = await publicClient.getEnsAddress({ name: 'vitalik.eth' });
```

### Obtener nombre y avatar del usuario
```typescript
const { address } = useAccount();
const { data: ensName } = useEnsName({ address, chainId: 1 });
const { data: ensAvatar } = useEnsAvatar({ name: ensName, chainId: 1 });
```

### Enviar transacción a nombre ENS
```typescript
const hash = await walletClient.sendTransaction({
  to: resolvedAddress,
  value: parseEther(amount)
});
```

## Recursos Adicionales

- [Documentación ENS](https://docs.ens.domains/)
- [Wagmi Documentation](https://wagmi.sh)
- [Viem Documentation](https://viem.sh)
- [Reown AppKit Docs](https://docs.reown.com/appkit)

## Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

MIT

## Autor

Workshop creado para aprender ENS de forma práctica y moderna.
