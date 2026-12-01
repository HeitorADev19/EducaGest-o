import { Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import { styles, colors } from '../styles';

export function Cabecalho({ usuario, onSair, tema, onAlternarTema }) {
  const { width } = useWindowDimensions();
  const mobile = width < 640;
  const controleUsuario = (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={`${usuario.origem === 'privada' ? 'Sair da conta' : 'Trocar perfil'}: ${usuario.nome}, ${usuario.perfil}`}
      onPress={onSair}
      style={mobile
        ? { minHeight: 48, marginTop: 10, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 9, backgroundColor: colors.canvas, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }
        : { alignItems: 'flex-end', paddingVertical: 4, paddingHorizontal: 4 }}
    >
      <View style={{ flex: 1, alignItems: mobile ? 'flex-start' : 'flex-end' }}>
        <Text numberOfLines={1} style={{ color: colors.ink, fontWeight: '700', fontSize: 12 }}>{usuario.nome}</Text>
        <Text style={{ color: colors.blue, fontSize: 10, marginTop: 3 }}>{usuario.perfil} · {usuario.origem === 'privada' ? 'Sair' : 'Trocar perfil'}</Text>
      </View>
      {mobile && <Text accessibilityElementsHidden style={{ color: colors.blue, fontSize: 16, marginLeft: 12 }}>›</Text>}
    </TouchableOpacity>
  );
  const controleTema = (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={`Ativar tema ${tema === 'dark' ? 'claro' : 'escuro'}`}
      onPress={onAlternarTema}
      style={{ minHeight: 44, minWidth: 44, paddingHorizontal: 10, paddingVertical: 8, alignItems: 'center', justifyContent: 'center', borderRadius: 9, backgroundColor: mobile ? colors.blueLight : 'transparent' }}
    >
      <Text style={{ color: colors.blue, fontWeight: '700', fontSize: 11 }}>{tema === 'dark' ? '☀ Claro' : '☾ Escuro'}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ backgroundColor: colors.white, paddingHorizontal: mobile ? 16 : 22, paddingVertical: mobile ? 12 : 15, borderBottomWidth: 1, borderColor: colors.line }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={styles.row}>
          <View style={{ backgroundColor: colors.ink, width: 39, height: 39, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginRight: 11 }}>
            <Text style={{ color: colors.white, fontWeight: '900', fontSize: 16 }}>E</Text>
          </View>
          <View>
            <Text style={{ color: colors.ink, fontSize: 16, fontWeight: '800' }}>EducaGestão</Text>
            <Text style={{ color: colors.muted, fontSize: 10 }}>Nome da Escola</Text>
          </View>
        </View>
        {controleTema}
        {!mobile && controleUsuario}
      </View>
      {mobile && controleUsuario}
    </View>
  );
}
