export interface CategoryProps {
  id?: string;
  name: string;
  description?: string;
}

export class Category {
  private props: CategoryProps;

  constructor(props: CategoryProps) {
    // Validação básica
    if (!props.name || props.name.trim().length < 3) {
      throw new Error(
        'Category name must be provided and have at least 3 characters.',
      );
    }

    this.props = {
      // Se o ID não for fornecido, a Entidade ainda não foi persistida
      id: props.id,
      name: props.name.trim(),
      description: props.description || '',
    };
  }

  // Getters para acessar as propriedades (evita acesso direto e garante imutabilidade controlada)
  public get id(): string | undefined {
    return this.props.id;
  }

  public get name(): string {
    return this.props.name;
  }

  public get description(): string {
    return this.props.description as string;
  }

  // Método de Negócio (exemplo)
  public updateName(newName: string): void {
    if (!newName || newName.trim().length < 3) {
      throw new Error('Category name update failed: Invalid new name.');
    }
    this.props.name = newName.trim();
  }

  // Converte a Entidade para um objeto simples (DTO de retorno)
  public toObject() {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
    };
  }
}
