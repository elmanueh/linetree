import {
  Mapper,
  Repository,
  RepositoryException,
  SparqlService,
  TripleRdf,
} from '@app/shared';
import { UUID } from 'node:crypto';

export class RepositoryRDF<T> implements Repository<T> {
  constructor(
    private readonly mapper: Mapper<T, TripleRdf>,
    protected readonly sparqlService: SparqlService,
  ) {}

  async save(entity: T): Promise<void> {
    try {
      const triple = this.mapper.domain2Persistance(entity);
      await this.sparqlService.insert(triple);
    } catch {
      throw new RepositoryException('The entity could not be created');
    }
  }

  async delete(id: UUID): Promise<void> {
    try {
      const triple = this.mapper.domain2Persistance({ id } as T);
      await this.sparqlService.delete(triple);
    } catch {
      throw new RepositoryException('The entity could not be deleted');
    }
  }

  findById(id: UUID): Promise<T> {
    return Promise.reject(new Error(`Method not implemented (id: ${id}).`));
    // const subject = `<http://example.org/resource/${id}>`;
    // const query = `
    //   SELECT ?p ?o WHERE {
    //     ${subject} ?p ?o .
    //   }
    // `;
    // const result = await this.sparqlService.query(query);
    // const bindings = result?.results?.bindings;
    //
    // if (!bindings || bindings.length === 0) {
    //   throw new Error(`No se encontró la entidad con ID ${id}`);
    // }
    //
    // // Asumimos que el primer resultado representa la entidad completa.
    // const triple = new Triple(
    //   subject,
    //   `<${bindings[0].p.value}>`,
    //   `<${bindings[0].o.value}>`,
    // );
    //
    // return this.mapper.persistance2Domain(triple);
  }

  findAll(): Promise<T[]> {
    return Promise.reject(new Error('Method not implemented.'));
  }
}
