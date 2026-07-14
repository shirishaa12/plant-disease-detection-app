const MODEL_URL = '/model/plant-disease/model.json'
const LABELS_URL = '/model/plant-disease/class_indices.json'

let runtimePromise

async function loadRuntime() {
  if (!runtimePromise) {
    runtimePromise = (async () => {
      const [tf, labelsResponse] = await Promise.all([
        import('@tensorflow/tfjs'),
        fetch(LABELS_URL),
      ])

      if (!labelsResponse.ok) {
        throw new Error('The disease label file could not be loaded.')
      }

      const labels = await labelsResponse.json()
      await tf.ready()
      const model = await tf.loadLayersModel(MODEL_URL)

      return { tf, labels, model }
    })().catch((error) => {
      runtimePromise = undefined
      throw error
    })
  }

  return runtimePromise
}

function loadImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('The selected image could not be read.'))
    image.src = source
  })
}

export async function classifyLeaf(source) {
  const [{ tf, labels, model }, image] = await Promise.all([
    loadRuntime(),
    loadImage(source),
  ])

  const makeCanvas = (crop, flip = false) => {
    const canvas = document.createElement('canvas')
    canvas.width = 224
    canvas.height = 224
    const context = canvas.getContext('2d', { willReadFrequently: true })
    context.save()
    if (flip) {
      context.translate(224, 0)
      context.scale(-1, 1)
    }
    if (crop) {
      const size = Math.min(image.naturalWidth || image.width, image.naturalHeight || image.height)
      const offsetX = ((image.naturalWidth || image.width) - size) / 2
      const offsetY = ((image.naturalHeight || image.height) - size) / 2
      context.drawImage(image, offsetX, offsetY, size, size, 0, 0, 224, 224)
    } else {
      context.drawImage(image, 0, 0, 224, 224)
    }
    context.restore()
    return canvas
  }

  const scores = tf.tidy(() => {
    const input = tf.stack([makeCanvas(false), makeCanvas(true), makeCanvas(true, true)].map((canvas) => tf.browser.fromPixels(canvas).toFloat().div(255)))
    const output = model.predict(input)
    return Array.from(output.mean(0).dataSync())
  })

  const ranked = scores
    .map((confidence, index) => ({
      label: labels[index],
      confidence,
    }))
    .sort((left, right) => right.confidence - left.confidence)
    .slice(0, 3)

  const [primary, secondary] = ranked
  const margin = primary.confidence - (secondary?.confidence ?? 0)

  return {
    ...primary,
    alternatives: ranked.slice(1),
    uncertain: primary.confidence < 0.72 || margin < 0.15,
    model: 'PlantVillage TensorFlow.js classifier',
  }
}
