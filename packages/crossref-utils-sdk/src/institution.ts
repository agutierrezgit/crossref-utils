import type { Element } from 'xast';
import type { Institution } from './types.js';
import { e } from './utils.js';

const MAX_INSTITUTIONS = 5;

export function institutionXml(institution: Institution): Element {
  const { name, ror, acronym, place } = institution;
  const children: Element[] = [e('institution_name', name)];
  if (ror) children.push(e('institution_id', { type: 'ror' }, ror));
  if (acronym) children.push(e('institution_acronym', acronym));
  if (place) children.push(e('institution_place', place));
  return e('institution', children);
}

export function createInstitutionsXml(institution?: Institution | Institution[]): Element[] {
  if (!institution) return [];
  const institutions = Array.isArray(institution) ? institution : [institution];
  return institutions.slice(0, MAX_INSTITUTIONS).map(institutionXml);
}
