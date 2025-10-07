export class TheSimpsonsApiConstant {
    private static baseUrl(path: string): string {
        return `https://thesimpsonsapi.com/api${path}`;
    }

    static get CHARACTER_FIND(): string { return this.baseUrl('/characters'); }
    static CHARACTER_FIND_ONE(id: number): string { return this.baseUrl(`/characters/${id}`); }
}