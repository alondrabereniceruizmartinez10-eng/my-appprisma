export class GetProductUseCase {
  constructor(private repository: any) {}

  async execute(id: string) {
    return this.repository.findById(id)
  }
}