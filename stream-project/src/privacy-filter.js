

async function* privacyFilterTransform(source){

   for await (const line of source) {

    const caseSensative=/password=Molla2005AtAmanuel/gi;

const cleanData=line.replace(caseSensative,'password=***********');

yield cleanData + '\n';

    }

}

export default privacyFilterTransform;