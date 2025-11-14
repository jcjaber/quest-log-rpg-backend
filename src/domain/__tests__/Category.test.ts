// src/domain/__tests__/Category.test.ts
import { Category } from '../Category';

describe('Category Entity', () => {
  it('deve ser capaz de criar uma nova Category com sucesso', () => {
    // ARRANJAR: Dados válidos
    const props = { name: 'Profissional', description: 'Tarefas do trabalho.' };

    // AGIR
    const category = new Category(props);

    // AFERIR
    expect(category).toBeDefined();
    expect(category.name).toBe('Profissional');
    expect(category.id).toBeUndefined(); // Garante que o ID não existe antes da persistência
  });

  it('deve lançar um erro se o nome da categoria tiver menos de 3 caracteres', () => {
    // ARRANJAR: Dados inválidos
    const invalidProps = { name: 'A', description: 'Nome muito curto.' };

    // AGIR / AFERIR: Testando a regra de negócio
    expect(() => {
      new Category(invalidProps);
    }).toThrow(
      'Category name must be provided and have at least 3 characters.',
    );
  });

  it('deve atualizar o nome se o novo nome for válido', () => {
    const category = new Category({ name: 'Old Name' });

    category.updateName('New Name');

    expect(category.name).toBe('New Name');
  });

  it('deve lançar um erro se updateName for chamado com um nome inválido', () => {
    const category = new Category({ name: 'Valid Name' });

    expect(() => {
      category.updateName('N');
    }).toThrow('Category name update failed: Invalid new name.');
  });
});
