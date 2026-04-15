export class ListProductsUseCase {
  constructor(private repository: any) {}

  async execute() {
    return this.repository.findAll()
  }
}