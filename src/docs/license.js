import { Scale } from 'lucide-react'

export default { id: 'license', title: 'License', icon: Scale,
  summary: 'Kaumodaki is open source under the BSD 3-Clause License.',
  blocks: [
    { t: 'p', x: 'In plain words, you may use, copy, modify and redistribute Kaumodaki, including in commercial work, as long as you follow three conditions.' },
    { t: 'steps', items: [
      ['Keep the notice in source', 'Redistributed source code must keep the copyright notice, the conditions and the disclaimer.'],
      ['Keep the notice in binaries', 'If you ship it in binary form, reproduce the same notice in your documentation or other materials.'],
      ['No endorsement', 'You may not use the name of the copyright holder or contributors to promote a product built from it without written permission.'],
    ] },
    { t: 'note', kind: 'info', x: 'The software comes as is, with no warranty. This page is a plain-language summary, not legal advice. The full text below is what counts.' },
    { t: 'h', x: 'Full text' },
    { t: 'code', lang: 'text', x: "BSD 3-Clause License\n\nCopyright (c) 2026, tarun\n\nRedistribution and use in source and binary forms, with or without\nmodification, are permitted provided that the following conditions are met:\n\n1. Redistributions of source code must retain the above copyright notice, this\n   list of conditions and the following disclaimer.\n\n2. Redistributions in binary form must reproduce the above copyright notice,\n   this list of conditions and the following disclaimer in the documentation\n   and/or other materials provided with the distribution.\n\n3. Neither the name of the copyright holder nor the names of its\n   contributors may be used to endorse or promote products derived from\n   this software without specific prior written permission.\n\nTHIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS \"AS IS\"\nAND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE\nIMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE\nDISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE\nFOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL\nDAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR\nSERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER\nCAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,\nOR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE\nOF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE." },
  ] }
