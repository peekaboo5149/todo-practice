import { useEffect, useRef } from 'react'

export const useRenderCounter = () => {
  const renderCount = useRef(0)
  useEffect(() => {
    renderCount.current += 1
    console.log(`Component rendered: ${renderCount.current}`)
  })
}
