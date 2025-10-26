
"use client";

import React, { useRef, useEffect, useState, useImperativeHandle, forwardRef } from 'react';
import type { editor } from 'monaco-editor';

interface MonacoEditorProps {
  language?: string;
  value?: string;
  onChange?: (value: string | undefined) => void;
  options?: editor.IStandaloneEditorConstructionOptions;
}

export interface MonacoEditorRef {
  trigger: (action: 'cut' | 'copy' | 'paste') => void;
}

export const MonacoEditor = forwardRef<MonacoEditorRef, MonacoEditorProps>(
  ({ language = 'javascript', value = '', onChange, options }, ref) => {
    const editorRef = useRef<HTMLDivElement>(null);
    const monacoEditorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
    const [isMounted, setIsMounted] = useState(false);

    useImperativeHandle(ref, () => ({
      trigger: (action) => {
        const editor = monacoEditorRef.current;
        if (!editor) return;

        editor.focus();

        const model = editor.getModel();
        const selection = editor.getSelection();
        const noSelection = selection?.isEmpty();

        if ((action === 'copy' || action === 'cut') && noSelection && model) {
            editor.setSelection(model.getFullModelRange());
        }

        editor.trigger('source', `editor.action.clipboard${action.charAt(0).toUpperCase() + action.slice(1)}Action`, null);
        
        if ((action === 'copy' || action === 'cut') && noSelection && selection) {
            setTimeout(() => editor.setSelection(selection), 100);
        }
      }
    }));

    useEffect(() => {
      setIsMounted(true);
      let monacoInstance: typeof import('monaco-editor') | null = null;

      const initMonaco = async () => {
        if (typeof window === 'undefined') return;
        const monaco = await import('monaco-editor');
        monacoInstance = monaco;

        if (editorRef.current && !monacoEditorRef.current) {
          const editorInstance = monaco.editor.create(editorRef.current, {
            value,
            language,
            ...options,
          });

          monacoEditorRef.current = editorInstance;

          editorInstance.onDidChangeModelContent(() => {
            onChange?.(editorInstance.getValue());
          });
        }
      };

      initMonaco();

      return () => {
        if (monacoEditorRef.current) {
          monacoEditorRef.current.dispose();
          monacoEditorRef.current = null;
        }
      };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
      if (monacoEditorRef.current && value !== monacoEditorRef.current.getValue()) {
        const model = monacoEditorRef.current.getModel();
        if (model) {
            monacoEditorRef.current.executeEdits('source', [{
                range: model.getFullModelRange(),
                text: value
            }]);
        } else {
            monacoEditorRef.current.setValue(value);
        }
      }
    }, [value]);

    useEffect(() => {
        const setModelLanguage = async () => {
            if (monacoEditorRef.current) {
                const monaco = await import('monaco-editor');
                const model = monacoEditorRef.current.getModel();
                if(model) {
                    monaco.editor.setModelLanguage(model, language);
                }
            }
        };
        setModelLanguage();
    }, [language]);
    
    return <div ref={editorRef} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />;
  }
);

MonacoEditor.displayName = 'MonacoEditor';
