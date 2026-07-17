'use client'

import { useState } from 'react'

export default function Calculator() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState<number | null>(null)
  const [operation, setOperation] = useState<string | null>(null)
  const [waitingForNewValue, setWaitingForNewValue] = useState(false)

  const handleNumber = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num)
      setWaitingForNewValue(false)
    } else {
      setDisplay(display === '0' ? num : display + num)
    }
  }

  const handleDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.')
      setWaitingForNewValue(false)
    } else if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }

  const handleOperation = (nextOperation: string) => {
    const currentValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(currentValue)
    } else if (operation) {
      const result = calculate(previousValue, currentValue, operation)
      setDisplay(String(result))
      setPreviousValue(result)
    }

    setOperation(nextOperation)
    setWaitingForNewValue(true)
  }

  const calculate = (prev: number, current: number, op: string): number => {
    switch (op) {
      case '+':
        return prev + current
      case '-':
        return prev - current
      case '*':
        return prev * current
      case '/':
        return prev / current
      default:
        return current
    }
  }

  const handleEquals = () => {
    const currentValue = parseFloat(display)

    if (previousValue !== null && operation) {
      const result = calculate(previousValue, currentValue, operation)
      setDisplay(String(result))
      setPreviousValue(null)
      setOperation(null)
      setWaitingForNewValue(true)
    }
  }

  const handleClear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForNewValue(false)
  }

  const Button = ({
    onClick,
    children,
    className = '',
  }: {
    onClick: () => void
    children: React.ReactNode
    className?: string
  }) => (
    <button
      onClick={onClick}
      className={`h-16 rounded-lg font-semibold text-lg transition-colors ${className}`}
    >
      {children}
    </button>
  )

  return (
    <div className="mx-auto max-w-sm">
      <div className="rounded-xl border border-gray-300 bg-white p-6 shadow-lg dark:border-gray-600 dark:bg-gray-800">
        <div className="mb-4 rounded-lg bg-gray-100 p-4 dark:bg-gray-700">
          <div className="text-right text-5xl font-bold text-gray-900 dark:text-gray-100">
            {display}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          <Button
            onClick={handleClear}
            className="col-span-2 bg-red-500 text-white hover:bg-red-600 dark:hover:bg-red-700"
          >
            Clear
          </Button>
          <Button
            onClick={() => handleOperation('/')}
            className="bg-orange-500 text-white hover:bg-orange-600 dark:hover:bg-orange-700"
          >
            ÷
          </Button>
          <Button
            onClick={() => handleOperation('*')}
            className="bg-orange-500 text-white hover:bg-orange-600 dark:hover:bg-orange-700"
          >
            ×
          </Button>

          <Button
            onClick={() => handleNumber('7')}
            className="bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
          >
            7
          </Button>
          <Button
            onClick={() => handleNumber('8')}
            className="bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
          >
            8
          </Button>
          <Button
            onClick={() => handleNumber('9')}
            className="bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
          >
            9
          </Button>
          <Button
            onClick={() => handleOperation('-')}
            className="bg-orange-500 text-white hover:bg-orange-600 dark:hover:bg-orange-700"
          >
            −
          </Button>

          <Button
            onClick={() => handleNumber('4')}
            className="bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
          >
            4
          </Button>
          <Button
            onClick={() => handleNumber('5')}
            className="bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
          >
            5
          </Button>
          <Button
            onClick={() => handleNumber('6')}
            className="bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
          >
            6
          </Button>
          <Button
            onClick={() => handleOperation('+')}
            className="bg-orange-500 text-white hover:bg-orange-600 dark:hover:bg-orange-700"
          >
            +
          </Button>

          <Button
            onClick={() => handleNumber('1')}
            className="bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
          >
            1
          </Button>
          <Button
            onClick={() => handleNumber('2')}
            className="bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
          >
            2
          </Button>
          <Button
            onClick={() => handleNumber('3')}
            className="bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
          >
            3
          </Button>
          <Button
            onClick={handleEquals}
            className="row-span-2 bg-green-500 text-white hover:bg-green-600 dark:hover:bg-green-700"
          >
            =
          </Button>

          <Button
            onClick={() => handleNumber('0')}
            className="col-span-2 bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
          >
            0
          </Button>
          <Button
            onClick={handleDecimal}
            className="bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
          >
            .
          </Button>
        </div>
      </div>
    </div>
  )
}
