import React from 'react'
import { Button } from '@/components/ui/button'

// JSX.Element の代わりに React.JSX.Element を使用します
function App(): React.JSX.Element {
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-zinc-950">
      <Button variant="default" size="lg" className="cursor-default font-bold">
        匠ランチャー 起動テスト
      </Button>
    </div>
  )
}

export default App
