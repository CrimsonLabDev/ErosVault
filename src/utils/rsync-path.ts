/** Turn a Windows path into the form the installed rsync accepts. */

export type RsyncPathStyle = 'cygdrive' | 'msys'

export function windowsPathForRsync(input: string, style: RsyncPathStyle): string {
  const forward = input.replace(/\\/g, '/')
  const match = /^([A-Za-z]):\/(.*)$/.exec(forward)
  if (!match) return forward
  const drive = match[1].toLowerCase()
  const rest = match[2].replace(/^\/+/, '')
  if (style === 'cygdrive') return `/cygdrive/${drive}/${rest}`
  return `/${drive}/${rest}`
}
