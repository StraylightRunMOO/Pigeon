import jss from 'jss'
import preset from 'jss-preset-default'

jss.setup(preset())

export function sheet(styles, options) {
  return jss.createStyleSheet(styles, options).attach()
}
