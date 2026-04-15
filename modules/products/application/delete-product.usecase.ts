export class DeleteProductUseCase {
  constructor(private repository: any) {}

  async execute(id: string) {
    return this.repository.delete(id)
  }
}