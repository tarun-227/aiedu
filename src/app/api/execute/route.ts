import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { code, language } = await request.json();
    if (typeof code !== 'string' || typeof language !== 'string') {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    const pistonLanguageMap: Record<string, string> = {
      cpp: 'cpp',
      c: 'c',
      python: 'python',
      java: 'java',
      rust: 'rust',
    };
    const pistonLang = pistonLanguageMap[language] || language;

    const resp = await fetch('https://emkc.org/api/v2/piston/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language: pistonLang,
        version: '*',
        files: [{ content: code }],
      }),
      // Prevent caching of execution responses
      cache: 'no-store',
    });

    const text = await resp.text();
    if (!resp.ok) {
      return NextResponse.json(
        { output: `Error from execution engine: ${resp.status} ${resp.statusText}\n${text}` },
        { status: 200 },
      );
    }

    let data: unknown;
    try {
      data = JSON.parse(text);
    } catch {
      return NextResponse.json(
        { output: 'Error: Executor returned non-JSON response.' },
        { status: 200 },
      );
    }

    const dataObj = data as { run?: { stdout?: string; stderr?: string; signal?: string; code?: number } };
    const stdout = dataObj?.run?.stdout ?? '';
    const stderr = dataObj?.run?.stderr ?? '';
    const signal = dataObj?.run?.signal ? `\n[Signal] ${dataObj.run.signal}` : '';
    const exitCode = typeof dataObj?.run?.code === 'number' ? `\n[Exit Code] ${dataObj.run.code}` : '';
    const out = `${stdout}${stderr ? `\n[Error]\n${stderr}` : ''}${signal}${exitCode}`.trim().slice(0, 20000);

    return NextResponse.json({ output: out || '[No output]' }, { status: 200 });
  } catch {
    return NextResponse.json(
      { output: 'Error: Could not execute code (network or server issue).' },
      { status: 200 },
    );
  }
}




