'use client'

import { useEffect, useState } from 'react'
import { ethers } from 'ethers'

export default function Home() {
  const [gas, setGas] = useState<number | null>(null)

  useEffect(() => {
    async function fetchGas() {
      const provider = new ethers.JsonRpcProvider(
        'https://mainnet.base.org'
      )
      const fee = await provider.getFeeData()
      if (fee.gasPrice) {
        setGas(Number(ethers.formatUnits(fee.gasPrice, 'gwei')))
      }
    }
    fetchGas()
  }, [])

  function mood(gas: number) {
    if (gas < 1) return '🟢 CHILL'
    if (gas < 3) return '🟡 OKAY'
    return '🔴 OUCH'
  }

  return (
    <main style={{
      display: 'flex',
      height: '100vh',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'sans-serif'
    }}>
      <div style={{
        padding: 24,
        borderRadius: 16,
        border: '1px solid #e5e7eb',
        textAlign: 'center',
        minWidth: 260
      }}>
        <h1>⚡ GasMood (Base)</h1>
        {gas ? (
          <>
            <p style={{ fontSize: 32 }}>{gas.toFixed(2)} gwei</p>
            <p style={{ fontSize: 20 }}>{mood(gas)}</p>
          </>
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </main>
  )
}
