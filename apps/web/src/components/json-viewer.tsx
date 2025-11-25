'use client';

import CodeMirror from '@uiw/react-codemirror';
import { json } from '@codemirror/lang-json';
import { oneDark } from '@codemirror/theme-one-dark';
import { motion } from 'framer-motion';

interface JsonViewerProps {
	data: unknown;
	className?: string;
}

export function JsonViewer({ data, className }: JsonViewerProps) {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.3 }}
			className={className}
		>
			<CodeMirror
				value={JSON.stringify(data, null, 2)}
				extensions={[json()]}
				theme={oneDark}
				editable={false}
				basicSetup={{
					lineNumbers: true,
					foldGutter: true,
					dropCursor: false,
					allowMultipleSelections: false,
				}}
			/>
		</motion.div>
	);
}
