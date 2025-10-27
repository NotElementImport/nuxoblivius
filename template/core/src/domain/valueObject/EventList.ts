export class EventList {
  private readonly map = new Map<string, Function>();

  public has(name: string) {
    return this.map.has(name);
  }

  public get(name: string) {
    return this.map.get(name);
  }

  public set(name: string, callback: Function) {
    this.map.set(name, callback);
  }

  public delete(name: string) {
    this.map.delete(name);
  }
};
