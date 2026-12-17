import type {ReactElement} from "react"

import {NumberInput} from "@qualcomm-ui/react/number-input"

import {VscodeThemeSelector} from "./vscode-theme-selector"

interface Props {
  fontSize?: string
  fontSizeLabel?: string
  onFontSizeChange?: (fontSize: string) => void
  onThemeChange?: (theme: string) => void
  theme?: string
}

export function getPreviewFontSize(value: string): number {
  const fontSize = Number(value)
  return Number.isFinite(fontSize) && fontSize > 0 ? fontSize : 13
}

export function VscodePreviewControls({
  fontSize,
  fontSizeLabel = "Base font size (px)",
  onFontSizeChange,
  onThemeChange,
  theme,
}: Props): ReactElement {
  return (
    <div className="vscode-demo-toolbar">
      {theme !== undefined && onThemeChange ? (
        <VscodeThemeSelector onThemeChange={onThemeChange} theme={theme} />
      ) : null}
      {fontSize !== undefined && onFontSizeChange ? (
        <NumberInput
          className="w-40"
          label={fontSizeLabel}
          min={1}
          onValueChange={({value}) => onFontSizeChange(value)}
          size="sm"
          value={fontSize}
        />
      ) : null}
    </div>
  )
}
