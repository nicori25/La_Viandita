import test from 'node:test';
import assert from 'node:assert/strict';
import {ROLES, MODULOS, inicioPorRol, puedeAcceder, puedeEditar, puedeLeerTabla} from '../src/utils/roles.js';
const expected = {administracion:'Dashboard',tesorero:'LibroCaja',distribucion:'Pedidos',secretario:'Asociados',asociado:'Dashboard',docente_asesor:'Dashboard',director:'Dashboard'};
for (const {id} of ROLES) test(`permisos de ${id}`,()=>{
  assert.equal(inicioPorRol(id),expected[id]);
  assert.ok(puedeAcceder(id,expected[id]));
  assert.equal(puedeAcceder(id,'Datos'),id==='administracion');
  for(const {name} of MODULOS) if(puedeEditar(id,name)) assert.ok(puedeAcceder(id,name));
  if(['asociado','docente_asesor','director'].includes(id)) assert.ok(MODULOS.every(m=>!puedeEditar(id,m.name)));
});
test('separación de módulos y referencias',()=>{
 assert.equal(puedeAcceder('tesorero','Asociados'),false);
 assert.equal(puedeLeerTabla('tesorero','asociados'),true);
 assert.equal(puedeLeerTabla('distribucion','libro_caja'),false);
 assert.equal(puedeLeerTabla('asociado','asociados'),false);
 assert.equal(puedeAcceder('director','Actas'),false);
 assert.equal(puedeAcceder('desconocido','Dashboard'),false);
});
