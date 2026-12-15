import test from 'node:test';import assert from 'node:assert/strict';import {validarAnuncio} from '../src/validador.js';
test('anúncio completo passa',()=>{const r=validarAnuncio({titulo:'Apartamento 1 quarto no Centro de Curitiba',preco:735000,area:42,bairro:'Centro',cidade:'Curitiba',quartos:1,vagas:1,descricao:'x'.repeat(150),fotos:12});assert.equal(r.ok,true);assert.ok(r.nota>=90)});
test('sem preço falha',()=>{assert.equal(validarAnuncio({titulo:'Casa grande em bairro bom',area:100,bairro:'X',cidade:'Y'}).ok,false)});
