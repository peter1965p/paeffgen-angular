import { Component, Input, OnInit, OnChanges, signal } from '@angular/core';

export interface TerminalLine { prefix: string; text: string; color: string }

@Component({
  selector: 'app-terminal',
  standalone: true,
  template: `
    <div class="mt-10 border rounded p-5 font-mono text-[11px] backdrop-blur-sm"
         style="background:linear-gradient(to bottom left,#ea580c,#6d28d9,#0f172a);border-color:#ea580c">
      <div class="flex items-center gap-2 mb-4">
        <div class="w-2.5 h-2.5 rounded-full" style="background:#ff5f56"></div>
        <div class="w-2.5 h-2.5 rounded-full" style="background:#febc2e"></div>
        <div class="w-2.5 h-2.5 rounded-full" style="background:#27c840"></div>
        <span class="text-slate-300 text-[9px] tracking-widest ml-2 uppercase">KERNEL_OUTPUT</span>
      </div>
      <div class="space-y-1.5">
        @for (line of lines.slice(0, visible()); track $index) {
          <div [class]="line.color">
            <span class="text-slate-400">{{ line.prefix }}</span>{{ line.text }}
          </div>
        }
        @if (visible() < lines.length) {
          <div class="text-slate-400">&gt; <span class="inline-block w-2 h-3 bg-blue-500 animate-pulse" style="vertical-align:-2px"></span></div>
        }
      </div>
    </div>
  `,
})
export class TerminalComponent implements OnInit, OnChanges {
  @Input() lines: TerminalLine[] = [];
  visible = signal(0);
  private timer: ReturnType<typeof setTimeout> | null = null;

  ngOnInit()    { this.start(); }
  ngOnChanges() { this.start(); }

  private start() {
    if (this.timer) clearTimeout(this.timer);
    this.visible.set(0);
    this.tick();
  }

  private tick() {
    if (this.visible() >= this.lines.length) return;
    this.timer = setTimeout(() => {
      this.visible.update(v => v + 1);
      this.tick();
    }, 700);
  }
}
