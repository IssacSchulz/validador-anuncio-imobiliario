export function validarAnuncio(a){
 const erros=[],avisos=[];
 if(!a.titulo||a.titulo.length<15)erros.push('título curto ou ausente');
 if(!(a.preco>0))erros.push('preço ausente');
 if(!(a.area>0))erros.push('área ausente');
 if(!a.bairro)erros.push('bairro ausente');
 if(!a.cidade)erros.push('cidade ausente');
 if(a.quartos==null)avisos.push('quartos não informado');
 if(a.vagas==null)avisos.push('vagas não informado');
 if(!a.descricao||a.descricao.length<120)avisos.push('descrição curta');
 if(!a.fotos||a.fotos<8)avisos.push('menos de 8 fotos');
 if(a.preco&&a.area){const m2=a.preco/a.area; if(m2<2000||m2>30000)avisos.push('preço por m² fora da faixa comum, conferir');}
 return {ok:erros.length===0,erros,avisos,precoM2:a.preco&&a.area?a.preco/a.area:null,nota:Math.max(0,100-erros.length*25-avisos.length*8)};
}
