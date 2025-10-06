declare module "prompt-sync" {
  export default function promptSync(options?: { sigint?: boolean }): (msg?: string) => string;
}
