import { useState } from 'react';
import { Alert, Text, View } from 'react-native';
import { CampoTexto } from '../components/CampoTexto';
import { Botao } from '../components/Botao';
import { SeletorCompacto } from '../components/SeletorCompacto';
import { styles, colors } from '../styles';

export function DiarioClasse({ dados, usuario, atualizar }) {
  const proprio = usuario.perfil === 'Professor';
  const [planoId, setPlanoId] = useState('');
  const [conteudo, setConteudo] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const planos = dados.planejamentos.filter((p) => usuario.perfil !== 'Professor' || p.professor === usuario.nome);
  const opcoesPlano = [
    { label: 'Selecione um planejamento', value: '' },
    ...planos.map((plano) => ({ label: `${plano.data} · ${plano.turma} · ${plano.disciplina}`, value: plano.id })),
  ];
  const salvar = (realizada) => {
    if (!planoId || !conteudo.trim()) return Alert.alert('Registro incompleto', 'Selecione um planejamento e informe o conteúdo ministrado.');
    const plano = planos.find((p) => p.id === planoId);
    atualizar('diario', (lista) => [{ id: `di-${Date.now()}`, planejamentoId: planoId, professor: usuario.nome, turma: plano.turma, disciplina: plano.disciplina, data: plano.data, conteudo, observacoes, realizada }, ...lista]);
    setConteudo(''); setObservacoes(''); Alert.alert('Diário atualizado', realizada ? 'Aula registrada como realizada.' : 'Registro salvo como aula não realizada.');
  };
  const obterPlanejamento = (registro) => dados.planejamentos.find((plano) => plano.id === registro.planejamentoId)
    || dados.planejamentos.find((plano) => plano.data === registro.data
      && plano.turma === registro.turma
      && plano.disciplina === registro.disciplina
      && plano.professor === registro.professor);
  return (
    <View>
      <Text style={styles.heading}>Diário de classe</Text><Text style={styles.subheading}>{proprio ? 'O planejamento é a intenção; o diário registra o que aconteceu.' : 'Compare o conteúdo planejado com o que foi registrado em aula.'}</Text>
      {proprio && <View style={styles.card}><Text style={styles.sectionTitle}>Registrar aula</Text>
        {planos.length ? <SeletorCompacto label="Planejamento" value={planoId} opcoes={opcoesPlano} onChange={setPlanoId} /> : <Text style={styles.emptyText}>Ainda não há planejamentos disponíveis.</Text>}
        <CampoTexto label="Conteúdo ministrado" value={conteudo} onChangeText={setConteudo} multiline />
        <CampoTexto label="Observações" value={observacoes} onChangeText={setObservacoes} multiline />
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}><Botao titulo="Aula realizada" onPress={() => salvar(true)} /><Botao titulo="Não realizada" variante="secundario" onPress={() => salvar(false)} /></View>
      </View>}
      <Text style={styles.sectionTitle}>Aulas anteriores</Text>
      {dados.diario.length ? dados.diario.map((registro) => {
        const plano = obterPlanejamento(registro);
        return <View key={registro.id} style={styles.card}>
          <Text style={{ color: registro.realizada ? colors.green : colors.red, fontSize: 11, fontWeight: '800' }}>{registro.realizada ? 'AULA REALIZADA' : 'AULA NÃO REALIZADA'}</Text>
          {registro.demonstracao && <Text style={{ color: colors.amber, fontSize: 10, fontWeight: '700', marginTop: 4 }}>REGISTRO DEMONSTRATIVO</Text>}
          <Text style={{ color: colors.ink, fontWeight: '700', marginTop: 6 }}>{registro.disciplina} · {registro.turma}</Text>
          <Text style={{ color: colors.muted, fontSize: 11, marginTop: 4 }}>{registro.data} · {registro.professor}</Text>
          {plano && <>
            <Text style={{ color: colors.muted, fontSize: 11, fontWeight: '700', marginTop: 10 }}>Conteúdo planejado</Text>
            <Text style={{ color: colors.ink, fontSize: 12, marginTop: 3 }}>{plano.conteudo}</Text>
          </>}
          <Text style={{ color: colors.muted, fontSize: 11, fontWeight: '700', marginTop: 10 }}>Conteúdo ministrado</Text>
          <Text style={{ color: colors.ink, fontSize: 12, marginTop: 3 }}>{registro.conteudo}</Text>
          {!!registro.observacoes && <><Text style={{ color: colors.muted, fontSize: 11, fontWeight: '700', marginTop: 10 }}>Observações</Text><Text style={{ color: colors.ink, fontSize: 12, marginTop: 3 }}>{registro.observacoes}</Text></>}
        </View>;
      }) : <View style={styles.empty}><Text style={styles.emptyText}>Nenhum registro no diário.</Text></View>}
    </View>
  );
}