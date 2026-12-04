/* Course markup is data. Only the fixed HTML fragments below enter the reader. */
function expressionEnd(source, start) {
  let depth = 1, quote = '';
  for (let i = start + 1; i < source.length; i++) {
    const c = source[i];
    if (quote) {
      if (c === '\\') i++;
      else if (c === quote) quote = '';
    } else if ('"\'`'.includes(c)) quote = c;
    else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) return i + 1;
  }
  return start + 1;
}
function courseText(source) {
  const tags = /^(?:box|row|text|badge|textarea|button|list|list-item|radio-group|radio|checkbox|label|input|divider|icon|svg|rect|path|caption|grid|grid-item|pressable|line|circle|title|card|g|ellipse|defs|radialGradient|stop|slider|table|table-row|table-cell)$/i;
  let out = '';
  for (let i = 0; i < source.length;) {
    if (source[i] === '{') {
      const end = expressionEnd(source,i);
      const body = source.slice(i+1,end-1).trim();
      if (end > i+1 && /^(?:@body|[#/:]|[a-zA-Z_$])/.test(body)) {
        if (/^@body\s+const\s+\w+\s*=\s*\[/.test(body)) {
          const literal = body.slice(body.indexOf('=')+1).trim().replace(/;$/,'');
          const strings = [...literal.matchAll(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g)]
            .map(m=>m[0].slice(1,-1).replace(/\\(["'])/g,'$1')).filter(Boolean);
          if (strings.length) out += '\n'+strings.map((s,n)=>(n+1)+'. '+s).join('\n')+'\n';
        }
        i=end; continue;
      }
    }
    if (source[i] === '<') {
      const match = /^<(\/?)([\w-]+)\b/.exec(source.slice(i));
      if (match && tags.test(match[2])) {
        let end=i+match[0].length, quote='';
        while(end<source.length){
          const c=source[end++];
          if(quote){if(c===quote)quote='';}
          else if(c==='"'||c==="'")quote=c;
          else if(c==='{')end=expressionEnd(source,end-1);
          else if(c==='>')break;
        }
        if(match[2]==='list-item'&&!match[1])out+='\n- ';
        else if(match[2]==='table-cell')out+=' ';
        else if(match[1] && !['text','badge','table-cell'].includes(match[2]))out+='\n';
        i=end;continue;
      }
    }
    out+=source[i++];
  }
  return out;
}
function readingView(value){
  const source=String(value||'');
  const rich=/<(?:box|row|text|badge|textarea|radio|grid|card|caption)\b|\{@body/.test(source);
  const lines=(rich?courseText(source):source).split(/\r?\n/);
  const inline=s=>esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<code>$1</code>');
  let html='', list='';
  const close=()=>{if(list)html+='</'+list+'>';list='';};
  for(let index=0;index<lines.length;index++){
    let line=lines[index];
    if(/^\s*\|/.test(line) && /^\s*\|[\s:|-]+\|\s*$/.test(lines[index+1]||'')){
      close();
      const cells=(row,tag)=>'<tr>'+row.trim().replace(/^\||\|$/g,'').split('|').map(c=>'<'+tag+'>'+inline(c.trim())+'</'+tag+'>').join('')+'</tr>';
      html+='<div class="reading-table"><table><thead>'+cells(line,'th')+'</thead><tbody>';
      index++;
      while(/^\s*\|/.test(lines[index+1]||'')) html+=cells(lines[++index],'td');
      html+='</tbody></table></div>';
      continue;
    }
    line=line.trim();
    if(!line)continue;
    const item=/^(?:([-*])|(\d+)[.)])\s+(.+)/.exec(line);
    if(item){
      const kind=item[1]?'ul':'ol';
      if(list!==kind){close();list=kind;html+='<'+kind+'>';}
      html+='<li'+(item[2]?' value="'+Number(item[2])+'"':'')+'>'+inline(item[3])+'</li>';
      continue;
    }
    close();
    const heading=/^#{1,6}\s+(.+)/.exec(line);
    html+=heading?'<h3>'+inline(heading[1])+'</h3>':line==='---'?'<hr>':'<p>'+inline(line)+'</p>';
  }
  close();
  return '<article class="reading">'+html+'</article>'+(rich?'<details><summary>查看保存的原文</summary><pre>'+esc(source)+'</pre></details>':'');
}

