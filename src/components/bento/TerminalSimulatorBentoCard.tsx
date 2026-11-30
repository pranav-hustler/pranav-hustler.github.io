import React, { useState, useRef, useEffect } from 'react';

interface TerminalLog {
  text: string;
  type: 'cmd' | 'output' | 'success' | 'warn' | 'info';
}

export const TerminalSimulatorBentoCard: React.FC = () => {
  const [logs, setLogs] = useState<TerminalLog[]>([
    { text: 'pranav-os v2.4 · sandbox execution environment active', type: 'info' },
    { text: 'Type a command or click a quick-chip below to test systems.', type: 'info' },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const executeCommand = async (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    setLogs((prev) => [...prev, { text: `> ${cmd}`, type: 'cmd' }]);
    setInputVal('');
    setIsRunning(true);

    if (trimmed === 'clear') {
      setLogs([]);
      setIsRunning(false);
      return;
    }

    if (trimmed === 'help') {
      setLogs((prev) => [
        ...prev,
        { text: 'Available commands:', type: 'info' },
        { text: '  run eval      - Run 32-task SandboxAgent verification suite', type: 'output' },
        { text: '  test agent    - Simulate 5-node LangGraph autonomous fix loop', type: 'output' },
        { text: '  status        - Check live health of Railway deployments', type: 'output' },
        { text: '  cat resume    - View verified academic credentials & GPA', type: 'output' },
        { text: '  clear         - Clear terminal screen', type: 'output' },
      ]);
      setIsRunning(false);
      return;
    }

    if (trimmed === 'run eval') {
      setLogs((prev) => [
        ...prev,
        { text: '⚡ Initializing evals/run_eval.py (32 tasks: 22 HumanEval + 10 edge cases)...', type: 'info' },
      ]);
      await new Promise((r) => setTimeout(r, 600));
      setLogs((prev) => [
        ...prev,
        { text: '  [pass@1] Single-shot baseline: 23/32 passed (71.9%)', type: 'warn' },
      ]);
      await new Promise((r) => setTimeout(r, 600));
      setLogs((prev) => [
        ...prev,
        { text: '  [critic_loop] Auto-correcting 9 failures in isolated Docker sandboxes...', type: 'info' },
      ]);
      await new Promise((r) => setTimeout(r, 700));
      setLogs((prev) => [
        ...prev,
        { text: '✓ [pass@final] 32/32 tasks passed (100.0%) across all test cases!', type: 'success' },
      ]);
      setIsRunning(false);
      return;
    }

    if (trimmed === 'test agent') {
      setLogs((prev) => [
        ...prev,
        { text: '🚀 Dispatching task to 5-node LangGraph orchestrator...', type: 'info' },
      ]);
      await new Promise((r) => setTimeout(r, 500));
      setLogs((prev) => [
        ...prev,
        { text: '  Node 1: research_planner → parsed task constraints', type: 'output' },
        { text: '  Node 2: code_generator → synthesized Python solution', type: 'output' },
        { text: '  Node 3: docker_runner → executed in container (memory=256M, net=none)', type: 'output' },
        { text: '  Node 4: failure_critic → normalized traceback & verified fix strategy', type: 'output' },
        { text: '✓ Node 5: response_agent → tests passed cleanly with zero violations', type: 'success' },
      ]);
      setIsRunning(false);
      return;
    }

    if (trimmed === 'status') {
      setLogs((prev) => [
        ...prev,
        { text: 'Checking live production infrastructure...', type: 'info' },
        { text: '● SandboxAgent UI: https://frontend-production-86e2d78b.up.railway.app [200 OK]', type: 'success' },
        { text: '● InsightAI RAG:    https://frontend-production-f157fdfc.up.railway.app [200 OK]', type: 'success' },
        { text: '● GitHub CI:        All 53 automated tests passing in main', type: 'success' },
      ]);
      setIsRunning(false);
      return;
    }

    if (trimmed === 'cat resume') {
      setLogs((prev) => [
        ...prev,
        { text: 'Student: Pranav Gonuguntla', type: 'output' },
        { text: 'University: SRM Institute of Science & Technology (B.Tech CSE)', type: 'output' },
        { text: 'Cumulative GPA: 9.47 / 10.0 (Aug 2024 – Present)', type: 'success' },
        { text: 'CBSE 12th: 85.2% · ICSE 10th: 96.8% distinction', type: 'output' },
      ]);
      setIsRunning(false);
      return;
    }

    setLogs((prev) => [
      ...prev,
      { text: `Command not found: "${cmd}". Type "help" or click a quick chip.`, type: 'warn' },
    ]);
    setIsRunning(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal);
    }
  };

  return (
    <div id="terminal" className="bento-card col-span-12 lg:col-span-7 flex flex-col justify-between p-6 sm:p-7 relative overflow-hidden bg-neutral-950/90 text-neutral-100 border border-neutral-800">
      {/* MacOS Terminal Window Header */}
      <div>
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 font-mono text-xs text-neutral-400">
              agent_sandbox.sh
            </span>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            DOCKER SANDBOX
          </span>
        </div>

        {/* Quick-Run Action Chips */}
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          <span className="text-[11px] font-mono text-neutral-500 mr-1">Quick:</span>
          {['run eval', 'test agent', 'status', 'cat resume'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => executeCommand(cmd)}
              disabled={isRunning}
              className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-neutral-900 hover:bg-neutral-800 text-cyan-400 border border-neutral-700/60 transition-colors cursor-pointer disabled:opacity-50"
            >
              ${cmd}
            </button>
          ))}
          <button
            onClick={() => executeCommand('clear')}
            className="px-2 py-1 rounded-md text-[11px] font-mono bg-neutral-900 hover:bg-neutral-800 text-neutral-400 border border-neutral-800 transition-colors cursor-pointer"
          >
            clear
          </button>
        </div>

        {/* Scrollable Terminal Output Screen */}
        <div className="h-44 sm:h-52 overflow-y-auto font-mono text-xs space-y-1.5 pr-2 no-scrollbar">
          {logs.map((log, i) => (
            <div
              key={i}
              className={`leading-relaxed ${
                log.type === 'cmd'
                  ? 'text-white font-bold'
                  : log.type === 'success'
                  ? 'text-emerald-400'
                  : log.type === 'warn'
                  ? 'text-amber-400'
                  : log.type === 'info'
                  ? 'text-cyan-400'
                  : 'text-neutral-300'
              }`}
            >
              {log.text}
            </div>
          ))}
          <div ref={terminalEndRef} />
        </div>
      </div>

      {/* Terminal Interactive Input Field */}
      <div className="mt-4 pt-3 border-t border-neutral-800 flex items-center gap-2">
        <span className="font-mono text-xs text-cyan-400 font-bold">$</span>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type command ('help', 'run eval', 'test agent')..."
          className="flex-1 bg-transparent border-none text-xs font-mono text-white placeholder-neutral-600 focus:outline-none"
        />
        <button
          onClick={() => executeCommand(inputVal)}
          className="px-2.5 py-1 rounded text-[11px] font-mono bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 transition-colors cursor-pointer"
        >
          Run
        </button>
      </div>
    </div>
  );
};
