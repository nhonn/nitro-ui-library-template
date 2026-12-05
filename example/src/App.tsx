import { useCallback, useState } from 'react'
import { Placeholder } from 'nitro-placeholder'
import {
  ScrollView,
  ScrollViewContent,
  Text,
  useColorScheme,
  useSafeAreaInsets,
} from 'nitro-ui-renderer'

import { Button } from './Button'

export function App() {
  const insets = useSafeAreaInsets()
  const colorScheme = useColorScheme()
  const textColor = colorScheme === 'dark' ? 'white' : 'black'
  const [status, setStatus] = useState('Ready.')

  const add = useCallback(() => setStatus(`2 + 3 = ${Placeholder.add(2, 3)}`), [])
  const greet = useCallback(() => {
    setStatus('Greeting...')
    Placeholder.greet('NitroUI').then(setStatus, (error: unknown) =>
      setStatus(error instanceof Error ? error.message : String(error)),
    )
  }, [])

  return (
    <ScrollView layout={{ flex: 1 }}>
      <ScrollViewContent
        layout={{
          paddingTop: insets.top + 24,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 20,
        }}
      >
        <Text fontSize={28} fontWeight="bold" color={textColor}>
          nitro-placeholder
        </Text>
        <Text color={0x666666ff} layout={{ marginTop: 8 }}>
          {status}
        </Text>
        <Button title="Add 2 + 3" onPress={add} />
        <Button title="Greet" onPress={greet} />
      </ScrollViewContent>
    </ScrollView>
  )
}
