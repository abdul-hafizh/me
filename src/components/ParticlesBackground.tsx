import { useMemo } from 'react'
import { Particles, ParticlesProvider } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import type { Engine, ISourceOptions } from '@tsparticles/engine'

async function initEngine(engine: Engine) {
  await loadSlim(engine)
}

function ParticlesBackground() {
  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: 'transparent' } },
      fpsLimit: 60,
      detectRetina: true,
      interactivity: {
        detectsOn: 'window',
        events: {
          onHover: { enable: true, mode: 'grab' },
          resize: { enable: true },
        },
        modes: {
          grab: { distance: 160, links: { opacity: 0.7 } },
        },
      },
      particles: {
        color: { value: '#c084fc' },
        links: {
          color: '#a855f7',
          distance: 140,
          enable: true,
          opacity: 0.25,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.6,
          direction: 'none',
          random: true,
          straight: false,
          outModes: { default: 'out' },
        },
        number: {
          value: 70,
          density: { enable: true, width: 1920, height: 1080 },
        },
        opacity: { value: 0.35 },
        shape: { type: 'circle' },
        size: { value: { min: 1, max: 3 } },
      },
    }),
    [],
  )

  return (
    <div className="particles-bg">
      <ParticlesProvider init={initEngine}>
        <Particles id="tsparticles" options={options} />
      </ParticlesProvider>
    </div>
  )
}

export default ParticlesBackground
