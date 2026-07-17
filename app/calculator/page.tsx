import Calculator from '@/components/Calculator'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Calculator' })

export default function CalculatorPage() {
  return (
    <>
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        <div className="space-y-2 pt-6 pb-8 md:space-y-5">
          <h1 className="text-3xl leading-9 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14 dark:text-gray-100">
            Calculator
          </h1>
          <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
            A simple calculator for basic arithmetic operations
          </p>
        </div>
        <div className="container py-12">
          <Calculator />
        </div>
      </div>
    </>
  )
}
