// /src/domain/Task.ts

import { Category } from './Category'; // Dependência interna do Domínio

/**
 * Define o estado atual da Quest/Task.
 */
export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

/**
 * Propriedades para a criação ou reconstituição de uma Task.
 */
export interface TaskProps {
  id?: string;
  title: string;
  description: string;
  status?: TaskStatus;
  category: Category; // A Entidade Task depende da Entidade Category
  dueDate?: Date;
  createdAt?: Date;
  completedAt?: Date;
  // Futuro: Pontos de Experiência (XP)
  xpPoints?: number;
}

export class Task {
  private props: TaskProps;

  constructor(props: TaskProps) {
    // Aplica regras de negócio essenciais na criação da Entidade (Clean Code)
    if (!props.title || props.title.trim().length < 5) {
      throw new Error(
        'Task title must be provided and have at least 5 characters.',
      );
    }

    this.props = {
      id: props.id,
      title: props.title.trim(),
      description: props.description,
      status: props.status || 'PENDING', // Valor padrão
      category: props.category,
      dueDate: props.dueDate,
      createdAt: props.createdAt || new Date(),
      completedAt: props.completedAt,
      xpPoints: props.xpPoints || 10, // Quest padrão vale 10 XP
    };
  }

  // Getters
  public get id(): string | undefined {
    return this.props.id;
  }
  public get title(): string {
    return this.props.title;
  }
  public get description(): string {
    return this.props.description;
  }
  public get status(): TaskStatus {
    return this.props.status as TaskStatus;
  }
  public get category(): Category {
    return this.props.category;
  }
  public get xpPoints(): number {
    return this.props.xpPoints || 0;
  }
  public get completedAt(): Date | undefined {
    return this.props.completedAt;
  }
  // ... outros getters

  // Método de Negócio: Mudança de Status
  public complete(): void {
    if (this.props.status === 'COMPLETED') {
      return; // Já concluída, não faz nada
    }

    // A regra de negócio para a conclusão da Quest
    this.props.status = 'COMPLETED';
    this.props.completedAt = new Date();
    // Futuras regras: Acumular XP no perfil do usuário, disparar evento de recompensa, etc.
  }

  // Reconstituição para o Repositório (quando carregada do DB)
  public static create(props: TaskProps): Task {
    return new Task(props);
  }

  // Converte a Entidade para um objeto simples (DTO de retorno)
  public toObject() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      status: this.status,
      xpPoints: this.xpPoints,
      category: this.category.toObject(), // Inclui o objeto Categoria
      // ... outros campos
    };
  }
}
