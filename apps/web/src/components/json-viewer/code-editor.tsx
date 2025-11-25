'use client';

import CodeMirror from '@uiw/react-codemirror';
import { json } from '@codemirror/lang-json';
import { oneDark } from '@codemirror/theme-one-dark';
import { motion } from 'framer-motion';

interface CodeEditorViewerProps {
	value: string;
	readOnly?: boolean;
	className?: string;
	height?: string;
}

export function CodeEditorViewer({ value, readOnly = true, className, height = '400px' }: CodeEditorViewerProps) {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.3 }}
			className={className}
		>
			<div className="rounded-lg overflow-hidden border border-border/50">
				<CodeMirror
					value={value}
					height={height}
					theme={oneDark}
					extensions={[json()]}
					editable={!readOnly}
					basicSetup={{
						lineNumbers: true,
						foldGutter: true,
						dropCursor: false,
						allowMultipleSelections: false,
					}}
					style={{
						fontSize: '13px',
						fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
					}}
				/>
			</div>
		</motion.div>
	);
}
