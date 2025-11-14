import { Task, TaskStatus } from '../Task';
import { Category } from '../Category';

describe('Task/Quest Entity', () => {
  // 1. Setup da Dependência: Category
  let validCategory: Category;

  beforeAll(() => {
    // Criamos a dependência necessária para a Task
    validCategory = new Category({
      name: 'Doméstica',
      description: 'Limpeza de casa',
    });
  });

  // TESTE 1: Criação e Status Padrão
  it('deve ser capaz de criar uma nova Task com sucesso e status PENDING por padrão', () => {
    // ARRANJAR
    const taskProps = {
      title: 'Lavar a louça do almoço',
      description: 'Não esquecer dos talheres',
      category: validCategory, // OK: Dependência fornecida
    };

    // AGIR
    const task = new Task(taskProps);

    // AFERIR
    expect(task).toBeDefined();
    expect(task.status).toBe('PENDING');
    expect(task.xpPoints).toBe(10);
  });

  // TESTE 2: Regra de Validação de Título
  it('deve lançar um erro se o título da Task tiver menos de 5 caracteres', () => {
    // ARRANJAR
    const invalidProps = {
      title: 'Lava',
      description: 'Tarefa inválida',
      category: validCategory,
    };

    // AGIR / AFERIR
    expect(() => {
      new Task(invalidProps);
    }).toThrow('Task title must be provided and have at least 5 characters.');
  });

  // TESTE 3: Método de Negócio complete()
  it('deve ser capaz de completar a Task, alterando o status e registrando a data', () => {
    // ARRANJAR
    const task = new Task({
      title: 'Pagar a conta de luz',
      description: 'Vence hoje',
      category: validCategory,
    });

    // AGIR
    task.complete();

    // AFERIR
    expect(task.status).toBe('COMPLETED');
    expect(task.completedAt).toBeInstanceOf(Date);
  });

  // TESTE 4: Idempotência do Método complete() (Onde estava o erro de tipagem)
  it('não deve alterar o status e a data se a Task já estiver COMPLETED', () => {
    // ARRANJAR
    const completedDate = new Date();
    const task = new Task({
      id: '1',
      title: 'Tarefa Completa',
      description: 'ok',
      category: validCategory, // <<<- CORREÇÃO APLICADA AQUI
      status: 'COMPLETED' as TaskStatus,
      completedAt: completedDate,
    });

    // AGIR
    task.complete();

    // AFERIR
    expect(task.status).toBe('COMPLETED');
    expect(task.completedAt).toEqual(completedDate);
  });
});
